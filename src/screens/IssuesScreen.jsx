import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  RefreshControl,
  TextInput,
  TouchableOpacity,
} from 'react-native';

import {
  useContext,
  useEffect,
  useState,
} from 'react';

import Swipeable from 'react-native-gesture-handler/ReanimatedSwipeable';

import AuthContext from '../providers/AuthContext';
import GithubContext from '../providers/GithubContext';

import {
  getIssues,
  updateIssueState,
  getProfile,
} from '../api/GithubApi';

export default function IssuesScreen() {
  const { token, user } = useContext(AuthContext);

  const [refreshing, setRefreshing] = useState(false);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const {
    issues,
    setIssues,
    loading,
    setLoading,
    error,
    setError,
  } = useContext(GithubContext);

  async function loadIssues() {
    try {
      setLoading(true);

      let username = user?.login;

      if (!username && token) {
        const profile = await getProfile(token);
        username = profile?.login;
      }

      const data = await getIssues(token, username);

      const issuesUnicas = data.filter((issue, index, self) =>
        self.findIndex(item => item.id === issue.id) === index
      );

      setIssues(issuesUnicas);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (token && issues.length === 0 && !loading) {
      loadIssues();
    }
  }, [token]);

  async function onRefresh() {
    try {
      setRefreshing(true);
      await loadIssues();
    } finally {
      setRefreshing(false);
    }
  }

  async function openIssue(item) {
    try {
      const parts = item.repository_url.split('/');
      const owner = parts[4];
      const repo = parts[5];

      const updatedIssue = await updateIssueState(
        token,
        owner,
        repo,
        item.number,
        'open'
      );

      setIssues(
        issues.map(issue =>
          issue.id === item.id
            ? updatedIssue
            : issue
        )
      );

    } catch (err) {
      console.log(err);
      setError(err.message);
    }
  }

  async function closeIssue(item) {
    try {
      const parts = item.repository_url.split('/');
      const owner = parts[4];
      const repo = parts[5];

      const updatedIssue = await updateIssueState(
        token,
        owner,
        repo,
        item.number,
        'closed'
      );

      setIssues(
        issues.map(issue =>
          issue.id === item.id
            ? updatedIssue
            : issue
        )
      );

    } catch (err) {
      console.log(err);
      setError(err.message);
    }
  }

  const filteredIssues = (issues || []).filter(issue => {
    const matchTitle =
      issue.title
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchStatus =
      filterStatus === 'all'
        ? true
        : issue.state === filterStatus;

    return matchTitle && matchStatus;
  });

  const uniqueFilteredIssues = filteredIssues.filter((issue, index, self) =>
    self.findIndex(item => item.id === issue.id) === index
  );

  function renderLeftActions() {
    return (
      <View style={styles.openAction}>
        <Text style={styles.actionText}>
          Abrir
        </Text>
      </View>
    );
  }

  function renderRightActions() {
    return (
      <View style={styles.closeAction}>
        <Text style={styles.actionText}>
          Fechar
        </Text>
      </View>
    );
  }

  if (loading) {
    return (
      <ActivityIndicator
        size="large"
        style={{ marginTop: 30 }}
      />
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text>{error}</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <TextInput
        style={styles.input}
        placeholder="Pesquisar issue..."
        value={search}
        onChangeText={setSearch}
      />

      <View style={styles.filterContainer}>
        <TouchableOpacity
          style={styles.filterButton}
          onPress={() => setFilterStatus('all')}
        >
          <Text style={styles.filterText}>Todas</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.filterButton}
          onPress={() => setFilterStatus('open')}
        >
          <Text style={styles.filterText}>Open</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.filterButton}
          onPress={() => setFilterStatus('closed')}
        >
          <Text style={styles.filterText}>Closed</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={uniqueFilteredIssues}
        keyExtractor={(item) => item.id.toString()}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        renderItem={({ item }) => {
          return (
            <Swipeable
              renderLeftActions={renderLeftActions}
              renderRightActions={renderRightActions}
              onSwipeableOpen={(direction) => {
                if (!item.repository_url) {
                  return;
                }

                if (direction === 'left') {
                  closeIssue(item);
                }

                if (direction === 'right') {
                  openIssue(item);
                }
              }}
            >
              <View style={styles.card}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.state}>Status: {item.state}</Text>
                <Text>Criada por: {item.user?.login}</Text>
              </View>
            </Swipeable>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  card: {
    padding: 15,
    margin: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    backgroundColor: '#fff',
  },

  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },

  state: {
    marginBottom: 5,
    fontWeight: 'bold',
  },

  openAction: {
    backgroundColor: 'green',
    justifyContent: 'center',
    alignItems: 'center',
    width: 120,
    marginVertical: 10,
    borderRadius: 8,
  },

  closeAction: {
    backgroundColor: 'red',
    justifyContent: 'center',
    alignItems: 'center',
    width: 120,
    marginVertical: 10,
    borderRadius: 8,
  },

  actionText: {
    color: '#fff',
    fontWeight: 'bold',
  },

  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 10,
    margin: 10,
    borderRadius: 8,
  },

  filterContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 10,
  },

  filterButton: {
    backgroundColor: '#24292e',
    padding: 10,
    borderRadius: 8,
  },

  filterText: {
    color: '#fff',
  },
});