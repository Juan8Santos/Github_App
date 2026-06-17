import { View, Text, Image, ActivityIndicator, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useContext, useEffect } from 'react';
import { Ionicons } from '@expo/vector-icons';
import AuthContext from '../providers/AuthContext';
import GithubContext from '../providers/GithubContext';
import { getProfile } from '../api/GithubApi';
import colors from '../theme/colors';

export default function HomeScreen({ navigation }) {
  const { token, logout, user } = useContext(AuthContext);
  const { profile, setProfile, setRepositories, setIssues, loading, setLoading, error, setError } = useContext(GithubContext);

  useEffect(() => {
    async function loadProfile() {
      try {
        setLoading(true);
        setError(null);
        const data = await getProfile(token);
        setProfile(data);
      } catch (erro) {
        setError(erro.message);
      } finally {
        setLoading(false);
      }
    }

    if (token) {
      loadProfile();
    }
  }, [token]);

  function handleLogout() {
    logout();
    setProfile(null);
    setRepositories([]);
    setIssues([]);
    setError(null);
    setLoading(false);

    if (navigation) {
      navigation.reset({
        index: 0,
        routes: [{ name: 'Login' }],
      });
    }
  }

  if (!token || error) {
    return (
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
      >
        <View style={styles.profileCard}>
          <Ionicons
            name="person-circle"
            size={96}
            color={colors.textSec}
          />
          <Text style={styles.name}>
            {user?.nome}
          </Text>
          <Text style={styles.login}>
            {user?.email}
          </Text>
          <TouchableOpacity
            style={styles.logoutBtn}
            onPress={handleLogout}
          >
            <Ionicons
              name="log-out-outline"
              size={18}
              color={colors.textPri}
              style={styles.logoutIcon}
            />
            <Text style={styles.logoutText}>
              Logout
            </Text>
          </TouchableOpacity>
        </View>
        <View style={styles.infoRow}>
          <Ionicons
            name="key-outline"
            size={16}
            color={colors.textPri}
            style={styles.infoIcon}
          />
          <Text style={styles.infoText}>
            Adicione um token GitHub na aba Perfil para acessar repositórios,
            issues e informações da conta GitHub.
          </Text>
        </View>
      </ScrollView>
    );
  }

  if (loading || !profile) {
    return (
      <View style={styles.center}>
        <ActivityIndicator
          size="large"
          color={colors.blue}
        />
        <Text style={styles.loadingText}>
          Carregando perfil
        </Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <View style={styles.profileCard}>
        <Image
          source={{ uri: profile?.avatar_url }}
          style={styles.avatar}
        />
        <Text style={styles.name}>
          {profile.name}
        </Text>
        <Text style={styles.login}>
          @{profile.login}
        </Text>
        {profile.bio ? (
          <Text style={styles.bio}>
            {profile.bio}
          </Text>
        ) : null}
        <TouchableOpacity
          style={styles.logoutBtn}
          onPress={handleLogout}
        >
          <Ionicons
            name="log-out-outline"
            size={18}
            color={colors.textPri}
            style={styles.logoutIcon}
          />
          <Text style={styles.logoutText}>
            Logout
          </Text>
        </TouchableOpacity>
      </View>
      <View style={styles.statsRow}>
        <View style={styles.stat}>
          <Text style={styles.statNumber}>
            {profile.followers}
          </Text>
          <Text style={styles.statLabel}>
            Seguidores
          </Text>
        </View>
        <View style={[styles.stat, styles.statBorder]}>
          <Text style={styles.statNumber}>
            {profile.following}
          </Text>
          <Text style={styles.statLabel}>
            Seguindo
          </Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statNumber}>
            {profile.public_repos}
          </Text>
          <Text style={styles.statLabel}>
            Repositórios
          </Text>
        </View>
      </View>
      {profile.location ? (
        <View style={styles.infoRow}>
          <Ionicons
            name="location-outline"
            size={16}
            color={colors.textPri}
            style={styles.infoIcon}
          />
          <Text style={styles.infoText}>
            {profile.location}
          </Text>
        </View>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },

  content: {
    padding: 16,
    gap: 12,
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: colors.bg,
  },

  loadingText: {
    marginTop: 12,
    color: colors.textSec,
    fontSize: 14,
  },

  errorIcon: {
    fontSize: 40,
    marginBottom: 10,
  },

  errorTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.textPri,
    marginBottom: 6,
    textAlign: 'center',
  },

  errorDetail: {
    color: colors.textSec,
    textAlign: 'center',
    fontSize: 14,
  },

  profileCard: {
    backgroundColor: colors.bg,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    paddingVertical: 28,
    paddingHorizontal: 16,
    shadowColor: 'rgba(0, 0, 0, 0.6)',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 16,
    elevation: 3,
  },

  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 3,
    borderColor: colors.border,
    marginBottom: 14,
  },

  name: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.textPri,
    marginBottom: 4,
  },

  login: {
    fontSize: 15,
    color: colors.textSec,
    marginBottom: 8,
  },

  bio: {
    fontSize: 14,
    color: colors.textPri,
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: 8,
  },

  statsRow: {
    flexDirection: 'row',
    backgroundColor: colors.bg,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    shadowColor: 'rgba(0, 0, 0, 0.6)',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 16,
    elevation: 3,
  },

  stat: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 16,
  },

  statBorder: {
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: colors.border,
  },

  statNumber: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.textPri,
  },

  statLabel: {
    fontSize: 12,
    color: colors.textSec,
    marginTop: 4,
  },

  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bg,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    shadowColor: 'rgba(0, 0, 0, 0.6)',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 16,
    elevation: 3,
  },

  infoIcon: {
    marginRight: 10,
  },

  infoText: {
    fontSize: 14,
    color: colors.textPri,
    flexShrink: 1,
  },

  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.red,
    borderRadius: 8,
    paddingVertical: 14,
    marginTop: 12,
    width: '100%'
  },

  logoutIcon: {
    marginRight: 8,
  },

  logoutText: {
    color: colors.textPri,
    fontSize: 15,
    fontWeight: 'bold',
  },
});