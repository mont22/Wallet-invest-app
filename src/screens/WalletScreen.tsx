import React, { useEffect } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { loadBalance, loadTransactions } from '../store/walletSlice';
import {
  BalanceSummary,
  EmptyState,
  LoadingState,
  TransactionItem,
} from '../components';
import { Transaction } from '../types';

export default function WalletScreen() {
  const dispatch = useAppDispatch();

  const { balance, transactions, isLoading } = useAppSelector(
    (state) => state.wallet
  );

  useEffect(() => {
    if (!balance) {
      dispatch(loadBalance());
    }
    dispatch(loadTransactions());
  }, [dispatch, balance]);

  const renderHeader = () => (
    <View>
      {balance && <BalanceSummary balance={balance} />}
      <Text style={styles.sectionTitle}>Transaction History</Text>
    </View>
  );

  const renderTransaction = ({ item }: { item: Transaction }) => (
    <TransactionItem transaction={item} />
  );

  if (isLoading && !balance) {
    return (
      <View style={styles.container}>
        <LoadingState />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={transactions}
        keyExtractor={(item) => item.id}
        renderItem={renderTransaction}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={
          !isLoading ? (
            <EmptyState message="No transactions yet" />
          ) : null
        }
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  listContent: {
    paddingBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 700,
    color: '#1a1a2e',
    marginHorizontal: 16,
    marginTop: 8,
    marginBottom: 12,
  },
});
