import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Opportunity } from '../types';
import { formatMoney } from '../utils/money';

interface OpportunityCardProps {
  opportunity: Opportunity;
  onPress: () => void;
}

export function OpportunityCard({ opportunity, onPress }: OpportunityCardProps) {
  return (
    <Pressable
      style={({ pressed }) => [styles.container, pressed && styles.pressed]}
      onPress={onPress}
    >
      <Text style={styles.name}>{opportunity.name}</Text>

      <View style={styles.statsRow}>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{opportunity.expectedReturn}%</Text>
          <Text style={styles.statLabel}>Annual Return</Text>
        </View>

        <View style={styles.stat}>
          <Text style={styles.statValue}>{opportunity.durationMonths} mo</Text>
          <Text style={styles.statLabel}>Duration</Text>
        </View>

        <View style={styles.stat}>
          <Text style={styles.statValue}>
            {formatMoney(opportunity.minimumInvestment)}
          </Text>
          <Text style={styles.statLabel}>Min. Investment</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  pressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  name: {
    fontSize: 18,
    fontWeight: 600,
    color: '#1a1a2e',
    marginBottom: 12,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  stat: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 14,
    fontWeight: 600,
    color: '#2d6a4f',
  },
  statLabel: {
    fontSize: 11,
    color: '#666',
    marginTop: 2,
  },
});
