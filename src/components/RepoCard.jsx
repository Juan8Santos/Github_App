import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Swipeable from 'react-native-gesture-handler/ReanimatedSwipeable';

import colors from '../theme/colors';

export default function RepoCard({ item, navigation }) {
  return (
    <Swipeable
      renderRightActions={() => (
        <View style={styles.swipePanel}>
          <Ionicons
            name="chevron-forward"
            size={22}
            color={colors.textPri}
          />
          <Text style={styles.swipeLabel}>
            Detalhes
          </Text>
        </View>
      )}
      onSwipeableOpen={() =>
        navigation.navigate('RepositoryDetails', {
          repository: item,
        })
      }
    >
      <View style={styles.card}>
        <View style={styles.cardTop}>
          <Text
            style={styles.repoName}
            numberOfLines={1}
          >
            {item.name}
          </Text>

          {item.private && (
            <View style={styles.privateBadge}>
              <Ionicons
                name="lock-closed-outline"
                size={10}
                color={colors.red}
                style={styles.lockIcon}
              />
              <Text style={styles.privateBadgeLabel}>
                Privado
              </Text>
            </View>
          )}
        </View>

        <Text
          style={styles.repoDesc}
          numberOfLines={2}
        >
          {item.description || 'Sem descrição'}
        </Text>

        {item.language && (
          <View style={styles.langRow}>
            <View style={styles.langDot} />
            <Text style={styles.langLabel}>
              {item.language}
            </Text>
          </View>
        )}

        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Ionicons
              name="star-outline"
              size={13}
              color={colors.textSec}
              style={styles.statIcon}
            />
            <Text style={styles.stat}>
              {item.stargazers_count}
            </Text>
          </View>

          <View style={styles.statItem}>
            <Ionicons
              name="git-branch-outline"
              size={13}
              color={colors.textSec}
              style={styles.statIcon}
            />
            <Text style={styles.stat}>
              {item.forks_count}
            </Text>
          </View>

          <View style={styles.statItem}>
            <Ionicons
              name="eye-outline"
              size={13}
              color={colors.textSec}
              style={styles.statIcon}
            />
            <Text style={styles.stat}>
              {item.watchers_count}
            </Text>
          </View>
        </View>
      </View>
    </Swipeable>
  );
}

const styles = StyleSheet.create({

  card: {
    marginHorizontal: 12,
    marginVertical: 5,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    backgroundColor: colors.bg,
    boxShadow: '0px 0px 6px rgba(0, 0, 0, 0.6)',
  },

  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },

  repoName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.blue,
    flex: 1,
  },

  privateBadge: {
    marginLeft: 8,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.red,
    flexDirection: 'row',
    alignItems: 'center',
  },

  lockIcon: {
    marginRight: 3,
  },

  privateBadgeLabel: {
    color: colors.red,
    fontSize: 10,
    fontWeight: '600',
  },

  repoDesc: {
    fontSize: 13,
    color: colors.textSec,
    lineHeight: 19,
    marginBottom: 10,
  },

  langRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },

  langDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#f1e05a',
    marginRight: 6,
  },

  langLabel: {
    fontSize: 12,
    color: colors.textSec,
  },

  statsRow: {
    flexDirection: 'row',
    gap: 16,
  },

  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  statIcon: {
    marginRight: 4,
  },

  stat: {
    fontSize: 13,
    color: colors.textSec,
  },

  swipePanel: {
    backgroundColor: colors.blue,
    justifyContent: 'center',
    alignItems: 'center',
    width: 90,
    marginVertical: 5,
    marginRight: 12,
    borderRadius: 8,
  },

  swipeLabel: {
    color: colors.textPri,
    fontWeight: 'bold',
    fontSize: 11,
    marginTop: 2,
  },
});