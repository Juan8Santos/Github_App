import { View, Text, FlatList, ActivityIndicator, StyleSheet, RefreshControl, TextInput, TouchableOpacity } from 'react-native';
import { useContext, useEffect, useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import Swipeable from 'react-native-gesture-handler/ReanimatedSwipeable';
import AuthContext from '../providers/AuthContext';
import GithubContext from '../providers/GithubContext';
import { getRepositories } from '../api/GithubApi';
import RepoCard from '../components/RepoCard';

import colors from '../theme/colors';

const SORT_OPTIONS = [
  { key: 'name', label: 'Nome', icon: 'list-outline' },
  { key: 'stars', label: 'Stars', icon: 'star-outline' },
  { key: 'forks', label: 'Forks', icon: 'git-branch-outline' },
];

export default function RepositoriesScreen({ navigation }) {
  const { repositories, setRepositories, profile, loading, setLoading, error, setError } = useContext(GithubContext);
  const { token } = useContext(AuthContext);

  const [search, setSearch] = useState('');
  const [sortType, setSortType] = useState('name');
  const [page, setPage] = useState(1);
  const [loadingMore, setLoadingMore] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const repositoriesList = Array.isArray(repositories)
  ? repositories
  : [];

  const filteredRepositories = repositoriesList
    .filter(repo => repo.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sortType === 'stars') return b.stargazers_count - a.stargazers_count;
      if (sortType === 'forks') return b.forks_count - a.forks_count;
      return a.name.localeCompare(b.name);
    });

  async function loadRepositories(currentPage = page) {
    try {
      currentPage === 1 && !refreshing
        ? setLoading(true)
        : setLoadingMore(true);

      const data = await getRepositories(token, currentPage);

      if (data.length === 0) {
        setHasMore(false);
        return;
      }

      if (currentPage === 1) {
        setRepositories(data);
      } else {
        const map = new Map(
          repositories.map(repo => [repo.id, repo])
        );

        data.forEach(repo => {
          map.set(repo.id, repo);
        });

        setRepositories(
          Array.from(map.values())
        );
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }

  useEffect(() => {
    if (token) {
      loadRepositories(page);
    }
  }, [page]);

  async function onRefresh() {
    try {
      setRefreshing(true);
      setHasMore(true);

      const data = await getRepositories(token, 1);

      setRepositories(data);

      if (page !== 1) {
        setPage(1);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setRefreshing(false);
    }
  }

  function loadMore() {
    if (loadingMore || !hasMore) {
      return;
    }

    setPage(prev => prev + 1);
  }

  const percentage = profile?.public_repos
    ? Math.min((repositories.length / profile.public_repos) * 100, 100)
    : 0;

  if (loading && page === 1) {
    return (
      <View style={styles.centerScreen}>
        <ActivityIndicator size="large" color={colors.blue} />
        <Text style={styles.loadingLabel}>Carregando</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centerScreen}>
        <Ionicons name="warning-outline" size={36} color={colors.textPri} />
        <Text style={styles.errorTitle}>Ops! algo deu errado.</Text>
        <Text style={styles.errorDetail}>{error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <Text style={styles.headerTitle}>Repositórios Carregados</Text>
          <Text style={styles.headerCount}>
            {repositories.length}
            {profile?.public_repos ? ` / ${profile.public_repos}` : ''}
          </Text>
        </View>

        <View style={styles.progressTrack}>
          <View
            style={[
              styles.progressFill,
              { width: `${percentage}%` }
            ]}
          />
        </View>

        <Text style={styles.progressLabel}>
          {percentage.toFixed(0)}% carregado
        </Text>
      </View>

      <View style={styles.searchRow}>
        <Ionicons
          name="search-outline"
          size={16}
          color={colors.textSec}
          style={styles.searchIcon}
        />

        <TextInput
          style={styles.searchInput}
          placeholder="Pesquisar repositório…"
          placeholderTextColor={colors.textSec}
          value={search}
          onChangeText={setSearch}
        />

        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch('')}>
            <Ionicons
              name="close"
              size={16}
              color={colors.textSec}
            />
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.sortRow}>
        {SORT_OPTIONS.map(opt => {
          const active = sortType === opt.key;

          return (
            <TouchableOpacity
              key={opt.key}
              style={[
                styles.sortBtn,
                active && styles.sortBtnActive
              ]}
              onPress={() => setSortType(opt.key)}
            >
              <Ionicons
                name={opt.icon}
                size={13}
                color={active ? colors.textPri : colors.textSec}
                style={styles.sortIcon}
              />

              <Text
                style={[
                  styles.sortLabel,
                  active && styles.sortLabelActive
                ]}
              >
                {opt.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <FlatList
        data={filteredRepositories}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.blue}
            colors={[colors.blue]}
          />
        }
        renderItem={({ item }) => (
          <RepoCard
            item={item}
            navigation={navigation}
          />
        )}
        ListEmptyComponent={
          !loading && !loadingMore
            ? <EmptyState search={search} />
            : null
        }
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={
          loadingMore ? (
            <View style={styles.footerRow}>
              <ActivityIndicator
                size="small"
                color={colors.blue}
              />
              <Text style={styles.footerLabel}>
                Carregando mais
              </Text>
            </View>
          ) : !hasMore && repositories.length > 0 ? (
            <Text style={styles.endLabel}>
              Todos os repositórios carregados
            </Text>
          ) : null
        }
      />
    </View>
  );
}

function EmptyState({ search }) {
  return (
    <View style={styles.emptyBox}>
      <Text style={styles.emptyTitle}>
        Nenhum repositório encontrado
      </Text>

      <Text style={styles.emptyHint}>
        {search
          ? 'Tente um termo diferente'
          : 'atualize a pagina'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },

  centerScreen: {
    flex: 1,
    backgroundColor: colors.bg,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },

  loadingLabel: {
    color: colors.textSec,
    marginTop: 12,
    fontSize: 14,
  },

  errorTitle: {
    color: colors.textPri,
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 6,
  },

  errorDetail: {
    color: colors.textSec,
    fontSize: 14,
    textAlign: 'center',
  },

  header: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 16,
  },

  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: 10,
  },

  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.textPri,
  },

  headerCount: {
    fontSize: 13,
    color: colors.textSec,
  },

  progressTrack: {
    height: 4,
    backgroundColor: colors.border,
    borderRadius: 2,
    overflow: 'hidden',
  },

  progressFill: {
    height: '100%',
    backgroundColor: colors.blue,
    borderRadius: 2,
  },

  progressLabel: {
    fontSize: 11,
    color: colors.textSec,
    marginTop: 4,
    textAlign: 'right',
  },

  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: 12,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    backgroundColor: colors.bg,
  },

  searchIcon: {
    marginRight: 8,
  },

  searchInput: {
    flex: 1,
    paddingVertical: 10,
    fontSize: 14,
    color: colors.textPri,
  },

  sortRow: {
    flexDirection: 'row',
    paddingHorizontal: 12,
    marginBottom: 10,
    gap: 8,
  },

  sortBtn: {
    flex: 1,
    flexDirection: 'row',
    paddingVertical: 8,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },

  sortBtnActive: {
    backgroundColor: colors.blue,
    borderColor: colors.blue,
  },

  sortIcon: {
    marginRight: 4,
  },

  sortLabel: {
    color: colors.textSec,
    fontSize: 13,
    fontWeight: '500',
  },

  sortLabelActive: {
    color: colors.textPri,
    fontWeight: '700',
  },

  listContent: {
    paddingBottom: 24,
    paddingTop: 4,
  },

  emptyBox: {
    alignItems: 'center',
    paddingTop: 64,
    paddingHorizontal: 32,
  },

  emptyIcon: {
    marginBottom: 14,
  },

  emptyTitle: {
    color: colors.textPri,
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 6,
  },

  emptyHint: {
    color: colors.textSec,
    fontSize: 13,
    textAlign: 'center',
  },

  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 16,
    gap: 8,
  },

  footerLabel: {
    color: colors.textSec,
    fontSize: 13,
  },

  endLabel: {
    color: colors.blue,
    textAlign: 'center',
    paddingVertical: 16,
    fontSize: 13,
  },

});