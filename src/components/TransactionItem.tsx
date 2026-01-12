import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Transaction } from '../types';
import { formatMoney } from '../utils/money';
import { formatDateTime } from '../utils/date';

interface TransactionItemProps {
  transaction: Transaction;
}

export function TransactionItem({ transaction }: TransactionItemProps) {
  const isDeposit = transaction.type === 'DEPOSIT';

  return (
    <View style={styles.container}>
      <View style={styles.leftSection}>
        <View
          style={[
            styles.typeBadge,
            isDeposit ? styles.depositBadge : styles.investBadge,
          ]}
        >
          <Text style={styles.typeText}>{transaction.type}</Text>
        </View>
        <Text style={styles.date}>
          {formatDateTime(transaction.createdAt)}
        </Text>
      </View>

      <Text style={[styles.amount, isDeposit ? styles.depositAmount : styles.investAmount]}>
        {isDeposit ? '+' : '-'}{formatMoney(transaction.amount)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 4,
    borderRadius: 8,
  },
  leftSection: {
    flex: 1,
  },
  typeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    alignSelf: 'flex-start',
    marginBottom: 4,
  },
  depositBadge: {
    backgroundColor: '#d4edda',
  },
  investBadge: {
    backgroundColor: '#cce5ff',
  },
  typeText: {
    fontSize: 11,
    fontWeight: 600,
    color: '#1a1a2e',
  },
  date: {
    fontSize: 12,
    color: '#666',
  },
  amount: {
    fontSize: 16,
    fontWeight: 600,
  },
  depositAmount: {
    color: '#2d6a4f',
  },
  investAmount: {
    color: '#0066cc',
  },
});
