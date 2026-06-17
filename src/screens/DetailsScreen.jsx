import { ScrollView, Text, StyleSheet, Linking, TouchableOpacity, View, } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../theme/colors';

export default function DetailsScreen({ route }) {
  const { repository } = route.params;
  const isPrivate = repository.visibility === 'private';
  const createdAt = new Date(repository.created_at).toLocaleDateString('pt-BR');
  const updatedAt = new Date(repository.updated_at).toLocaleDateString('pt-BR');

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <View style={styles.titleRow}>
          <Text style={styles.title} numberOfLines={2}>{repository.name}</Text>
          {isPrivate && (
            <View style={styles.privateBadge}>
              <Ionicons name="lock-closed-outline" size={10} color={colors.red} style={styles.lockIcon} />
              <Text style={styles.privateBadgeLabel}>Privado</Text>
            </View>
          )}
        </View>
        <Text style={styles.description}>
          {repository.description || 'Sem descrição'}
        </Text>
      </View>
      <View style={[styles.card, styles.statsCard]}>
        <Stats icon="star-outline" value={repository.stargazers_count} label="Stars" />
        <View style={styles.statDivider} />
        <Stats icon="git-branch-outline" value={repository.forks_count} label="Forks" />
        <View style={styles.statDivider} />
        <Stats icon="eye-outline" value={repository.watchers_count} label="Watchers" />
      </View>
      <View style={styles.card}>
        <InfoRow
          icon="code-slash-outline"
          label="Linguagem"
          value={repository.language || 'Sem dados'}
          language={repository.language}
        />
        <View style={styles.rowSep} />
        <InfoRow
          icon={isPrivate ? 'lock-closed-outline' : 'earth-outline'}
          label="Visibilidade"
          value={repository.visibility}
        />
        <View style={styles.rowSep} />
        <InfoRow icon="calendar-outline" label="Criado em" value={createdAt} />
        <View style={styles.rowSep} />
        <InfoRow icon="time-outline" label="Atualizado em" value={updatedAt} />
      </View>
        <TouchableOpacity
          style={styles.button}
          onPress={() => Linking.openURL(repository.html_url)}
        >
        <Ionicons name="logo-github" size={18} color="#fff" style={styles.buttonIcon} />
        <Text style={styles.buttonText}>Abrir no GitHub</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

function Stats({ icon, value, label }) {
  return (
    <View style={styles.statBlock}>
      <Ionicons name={icon} size={18} color={colors.textSec} />
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

function InfoRow({ icon, label, value, language }) {
  return (
    <View style={styles.infoRow}>
      <View style={styles.infoLeft}>
        <Ionicons name={icon} size={16} color={colors.textSec} style={styles.infoIcon} />
        <Text style={styles.infoLabel}>{label}</Text>
      </View>
      <View style={styles.infoRight}>
        {language && <View style={styles.langDot} />}
        <Text style={styles.infoValue} numberOfLines={1}>{value}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  scroll: { 
    backgroundColor: colors.bg 
  },

  container: { 
    padding: 16, 
    paddingBottom: 32 
  },

  card: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    backgroundColor: colors.bg,
    marginBottom: 12,
    shadowColor: 'rgba(0, 0, 0, 0.6)',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 6,
    elevation: 3,
  },

  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    padding: 16,
    paddingBottom: 8,
  },

  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.blue,
    flex: 1,
    marginRight: 8,
  },

  privateBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.red,
    marginTop: 2,
  },

  lockIcon: {
     marginRight: 3 
  },

  privateBadgeLabel: { 
    color: colors.red, 
    fontSize: 10, 
    fontWeight: '600' 
  },

  description: {
    fontSize: 14,
    color: colors.textSec,
    lineHeight: 20,
    paddingHorizontal: 16,
    paddingBottom: 16,
  },

  statsCard: { 
    flexDirection: 'row', 
    paddingVertical: 16 
  },

  statBlock: { 
    flex: 1, 
    alignItems: 'center', 
    gap: 4 
  },

  statDivider: { 
    width: 1, 
    backgroundColor: colors.border 
  },

  statValue: { 
    fontSize: 18, 
    fontWeight: 'bold', 
    color: colors.textPri, 
    marginTop: 4 
  },

  statLabel: { 
    fontSize: 11, 
    color: colors.textSec 
  },

  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 13,
  },
  
  infoLeft: { 
    flexDirection: 'row', 
    alignItems: 'center' 
  },

  infoIcon: { 
    marginRight: 10 
  },

  infoLabel: { 
    fontSize: 14, 
    color: colors.textSec 
  },

  infoRight: { 
    flexDirection: 'row', 
    alignItems: 'center' 
  },

  langDot: { 
    width: 10, 
    height: 10, 
    borderRadius: 5, 
    backgroundColor: '#f1e05a', 
    marginRight: 6 
  },

  infoValue: { 
    fontSize: 14, 
    color: colors.textPri, 
    fontWeight: '500', 
    maxWidth: 160 
  },

  rowSep: { 
    height: 1, 
    backgroundColor: colors.border, 
    marginLeft: 16 
  },

  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.blue,
    padding: 14,
    borderRadius: 8,
    marginTop: 4,
  },

  buttonIcon: { 
    marginRight: 8 
  },

  buttonText: { 
    color: '#fff', 
    fontWeight: 'bold', 
    fontSize: 15 
  },
});