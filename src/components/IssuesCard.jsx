import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Swipeable from 'react-native-gesture-handler/ReanimatedSwipeable';

import colors from '../theme/colors';

const STATUS_COLOR = {
  open: colors.blue,
  closed: colors.textSec,
};

export default function IssueCard({ item, onOpen, onClose }) {
  const isOpen = item.state === 'open';

  const parts = (item.repository_url || '').split('/');
  const repoName = parts[parts.length - 1] || '';

  return (
    <Swipeable
      renderLeftActions={() => (
        <View style={styles.actionOpen}>
          <Ionicons
            name="checkmark-circle-outline"
            size={22}
            color="#fff"
          />
          <Text style={styles.actionLabel}>
            Abrir
          </Text>
        </View>
      )}
      renderRightActions={() => (
        <View style={styles.actionClose}>
          <Ionicons
            name="close-circle-outline"
            size={22}
            color="#fff"
          />
          <Text style={styles.actionLabel}>
            Fechar
          </Text>
        </View>
      )}
      onSwipeableOpen={direction => {
        if (!item.repository_url) return;

        if (direction === 'right') {
          onOpen();
        }

        if (direction === 'left') {
          onClose();
        }
      }}
    >
      <View style={styles.card}>
        <View style={styles.cardTop}>
          <View
            style={[
              styles.statusBadge,
              isOpen
                ? styles.badgeOpen
                : styles.badgeClosed,
            ]}
          >
            <Ionicons
              name={
                isOpen
                  ? 'alert-circle-outline'
                  : 'checkmark-circle-outline'
              }
              size={11}
              color={
                isOpen
                  ? STATUS_COLOR.open
                  : STATUS_COLOR.closed
              }
              style={styles.statusIcon}
            />

            <Text
              style={[
                styles.statusLabel,
                {
                  color: isOpen
                    ? STATUS_COLOR.open
                    : STATUS_COLOR.closed,
                },
              ]}
            >
              {isOpen ? 'Aberta' : 'Fechada'}
            </Text>
          </View>
        </View>

        <Text
          style={styles.issueTitle}
          numberOfLines={2}
        >
          {item.title}
        </Text>

        <View style={styles.metaRow}>
          <Ionicons
            name="git-branch-outline"
            size={12}
            color={colors.textSec}
            style={styles.metaIcon}
          />

          <Text
            style={styles.metaText}
            numberOfLines={1}
          >
            {repoName}
          </Text>

          <Text style={styles.metaDot}>
            ·
          </Text>

          <Ionicons
            name="person-outline"
            size={12}
            color={colors.textSec}
            style={styles.metaIcon}
          />

          <Text style={styles.metaText}>
            {item.user?.login}
          </Text>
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
    marginBottom: 8,
  },

  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
    borderWidth: 1,
  },

  badgeOpen: {
    borderColor: STATUS_COLOR.open,
  },

  badgeClosed: {
    borderColor: colors.border,
  },

  statusIcon: {
    marginRight: 3,
  },

  statusLabel: {
    fontSize: 11,
    fontWeight: '600',
  },

  issueTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.textPri,
    lineHeight: 21,
    marginBottom: 10,
  },

  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  metaIcon: {
    marginRight: 4,
  },

  metaText: {
    fontSize: 12,
    color: colors.textSec,
    flexShrink: 1,
  },

  metaDot: {
    color: colors.border,
    marginHorizontal: 8,
    fontSize: 14,
  },

  actionOpen: {
    backgroundColor: STATUS_COLOR.open,
    justifyContent: 'center',
    alignItems: 'center',
    width: 90,
    marginVertical: 5,
    marginLeft: 12,
    borderRadius: 8,
  },

  actionClose: {
    backgroundColor: colors.textSec,
    justifyContent: 'center',
    alignItems: 'center',
    width: 90,
    marginVertical: 5,
    marginRight: 12,
    borderRadius: 8,
  },

  actionLabel: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 11,
    marginTop: 2,
  },
});