import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Balance } from '../types';
import { computeTotalBalance, formatMoney } from '../utils/money';

interface BalanceSummaryProps {
  balance: Balance;
}

export function BalanceSummary({ balance }: BalanceSummaryProps) {
  const totalBalance = computeTotalBalance(balance);

  return (
    <View style={styles.container}>
      <View style={styles.totalRow}>
        <Text style={styles.totalLabel}>Total Balance</Text>
        <Text style={styles.totalValue}>{formatMoney(totalBalance)}</Text>
      </View>

      <View style={styles.detailsRow}>
        <View style={styles.detailItem}>
          <Text style={styles.detailLabel}>Available</Text>
          <Text style={styles.detailValue}>
            {formatMoney(balance.available)}
          </Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.detailItem}>
          <Text style={styles.detailLabel}>Invested</Text>
          <Text style={styles.detailValue}>
            {formatMoney(balance.invested)}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1a1a2e',
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 16,
    marginVertical: 12,
  },
  totalRow: {
    alignItems: 'center',
    marginBottom: 20,
  },
  totalLabel: {
    color: '#a0a0a0',
    fontSize: 14,
    marginBottom: 4,
  },
  totalValue: {
    color: '#ffffff',
    fontSize: 32,
    fontWeight: 700,
  },
  detailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  detailItem: {
    alignItems: 'center',
    flex: 1,
  },
  detailLabel: {
    color: '#a0a0a0',
    fontSize: 12,
    marginBottom: 4,
  },
  detailValue: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 600,
  },
  divider: {
    width: 1,
    height: 40,
    backgroundColor: '#333',
  },
});
