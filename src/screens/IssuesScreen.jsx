import { View, Text, FlatList, ActivityIndicator, StyleSheet, RefreshControl, TextInput, TouchableOpacity } from 'react-native';
import { useContext, useEffect, useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import AuthContext from '../providers/AuthContext';
import GithubContext from '../providers/GithubContext';
import { getIssues, updateIssueState, getProfile } from '../api/GithubApi';
import colors from '../theme/colors';
import IssueCard from '../components/IssuesCard';

const STATUS_COLOR = { open: colors.blue, closed: colors.textSec };

const FILTER_OPTIONS = [
  { key: 'all', label: 'Todas' },
  { key: 'open', label: 'Abertas' },
  { key: 'closed', label: 'Fechadas' },
];

export default function IssuesScreen() {
  const { token, user } = useContext(AuthContext);
  const { issues, setIssues, loading, setLoading, error, setError } = useContext(GithubContext);
  const [refreshing, setRefreshing] = useState(false);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  async function loadIssues() {
    try {
      setLoading(true);
      let username = user?.login;

      if (!username && token) {
        const profile = await getProfile(token);
        username = profile?.login;
      }

      const data = await getIssues(token, username);

      const unique = data.filter((issue, i, self) =>
        self.findIndex(item => item.id === issue.id) === i
      );

      setIssues(unique);
    } catch (erro) {
      setError(erro.message || 'Erro ao carregar issues');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (token && issues.length === 0 && !loading) loadIssues();
  }, [token]);

  async function onRefresh() {
    try {
      setRefreshing(true);
      await loadIssues();
    } finally {
      setRefreshing(false);
    }
  }

  async function changeState(item, state) {
    try {
      const parts = item.repository_url.split('/');
      const owner = parts[parts.length - 2];
      const repo = parts[parts.length - 1];
      const updated = await updateIssueState(token, owner, repo, item.number, state);
      setIssues(issues.map(i => (i.id === item.id ? updated : i)));
    } catch (erro) {
      setError(erro.message || 'Erro ao atualizar issue');
    }
  }

  const filteredIssues = issues.filter(issue => {
      const matchTitle = issue.title.toLowerCase().includes(search.toLowerCase());
      const matchStatus = filterStatus === 'all' || issue.state === filterStatus;
      return matchTitle && matchStatus;
    }).filter((issue, i, self) => self.findIndex(item => item.id === issue.id) === i);

  const openCount = issues.filter(iss => iss.state === 'open').length;
  const closedCount = issues.filter(iss => iss.state === 'closed').length;

  if (loading) {
    return (
      <View style={styles.centerScreen}>
        <ActivityIndicator size="large" color={colors.blue} />
        <Text style={styles.loadingLabel}>Carregando issues…</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centerScreen}>
        <Ionicons name="warning-outline" size={36} color={colors.textPri} />
        <Text style={styles.errorTitle}>Ops! algo deu errado</Text>
        <Text style={styles.errorDetail}>{String(error)}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={filteredIssues}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <>
            <View style={styles.header}>
              <View style={styles.headerRow}>
                <Text style={styles.headerTitle}>Issues</Text>
                <Text style={styles.headerCount}>{issues.length} total</Text>
              </View>
              <View style={styles.summaryRow}>
                <View style={styles.summaryPill}>
                  <View style={[styles.summaryDot, { backgroundColor: STATUS_COLOR.open }]} />
                  <Text style={styles.summaryLabel}>{openCount} abertas</Text>
                </View>
                <View style={styles.summaryPill}>
                  <View style={[styles.summaryDot, { backgroundColor: STATUS_COLOR.closed }]} />
                  <Text style={styles.summaryLabel}>{closedCount} fechadas</Text>
                </View>
              </View>
            </View>
            <View style={styles.searchRow}>
              <Ionicons name="search-outline" size={16} color={colors.textSec} style={styles.searchIcon} />
              <TextInput
                style={styles.searchInput}
                placeholder="Pesquisar issue…"
                placeholderTextColor={colors.textSec}
                value={search}
                onChangeText={setSearch}
              />
              {search.length > 0 && (
                <TouchableOpacity onPress={() => setSearch('')}>
                  <Ionicons name="close" size={16} color={colors.textSec} />
                </TouchableOpacity>
              )}
            </View>
            <View style={styles.filterRow}>
              {FILTER_OPTIONS.map(opt => {
                const active = filterStatus === opt.key;
                return (
                  <TouchableOpacity
                    key={opt.key}
                    style={[styles.filterBtn, active && styles.filterBtnActive]}
                    onPress={() => setFilterStatus(opt.key)}
                  >
                    <Text style={[styles.filterLabel, active && styles.filterLabelActive]}>
                      {opt.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </>
        }
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.blue}
            colors={[colors.blue]}
          />
        }
        renderItem={({ item }) => (
          <IssueCard
            item={item}
            onOpen={() => changeState(item, 'open')}
            onClose={() => changeState(item, 'closed')}
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={styles.emptyTitle}>Nenhuma issue encontrada</Text>
            <Text style={styles.emptyHint}>
              {search ? 'Tente um termo diferente' : 'Tente atualizar o token'}
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: colors.bg 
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
    fontSize: 14 
  },

  errorTitle: { 
    color: colors.textPri, 
    fontSize: 18, 
    fontWeight: 'bold', 
    marginBottom: 6
  },

  errorDetail: { 
    color: colors.textSec,
    fontSize: 14, 
    textAlign: 'center' 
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
    color: colors.textPri 
  },

  headerCount: { 
    fontSize: 13, 
    color: colors.textSec 
  },

  summaryRow: { 
    flexDirection: 'row', 
    gap: 16 
  },

  summaryPill: { 
    flexDirection: 'row', 
    alignItems: 'center',
    gap: 6 
  },

  summaryDot: { 
    width: 8, 
    height: 8, 
    borderRadius: 4 
  },

  summaryLabel: { 
    fontSize: 12, 
    color: colors.textSec 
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
    marginRight: 8
  },

  searchInput: { 
    flex: 1, 
    paddingVertical: 10, 
    fontSize: 14, 
    color: colors.textPri 
  },

  filterRow: {
    flexDirection: 'row',
    paddingHorizontal: 12,
    marginBottom: 10,
    gap: 8,
  },

  filterBtn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  filterBtnActive: { 
    backgroundColor: colors.blue, 
    borderColor: colors.blue 
  },

  filterLabel: { 
    color: colors.textSec, 
    fontSize: 13, 
    fontWeight: '500' 
  },

  filterLabelActive: { 
    color: colors.textPri, 
    fontWeight: '700' 
  },

  listContent: { 
    paddingBottom: 24, 
    paddingTop: 4 
  },

  emptyBox: {
    alignItems: 'center',
    paddingTop: 64,
    paddingHorizontal: 32,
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
});