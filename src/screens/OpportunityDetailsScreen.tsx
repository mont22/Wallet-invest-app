import React, { useEffect, useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../navigation/types';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { processInvestment, clearError, loadBalance } from '../store/walletSlice';
import { LoadingState } from '../components';
import { Opportunity } from '../types';
import { formatMoney, hasSufficientFunds } from '../utils/money';

type ScreenRouteProp = RouteProp<RootStackParamList, 'OpportunityDetails'>;

export default function OpportunityDetailsScreen() {
  const route = useRoute<ScreenRouteProp>();
  const { opportunityId } = route.params;

  const dispatch = useAppDispatch();
  const { balance, error } = useAppSelector((state) => state.wallet);
  const { items: opportunities } = useAppSelector((state) => state.opportunities);

  const [isProcessing, setIsProcessing] = useState(false);

  const opportunity = opportunities.find((opp) => opp.id === opportunityId);
  const investmentAmount = opportunity?.minimumInvestment;

  useEffect(() => {
    if (!balance) {
      dispatch(loadBalance());
    }
  }, [dispatch, balance]);

  useEffect(() => {
    if (error) {
      Alert.alert('Investment Failed', error, [
        { text: 'OK', onPress: () => dispatch(clearError()) },
      ]);
      setIsProcessing(false);
    }
  }, [error, dispatch]);

  const canInvest =
    balance && investmentAmount && hasSufficientFunds(balance.available, investmentAmount);

  const handleInvest = () => {
    if (!canInvest || !investmentAmount) {
      Alert.alert(
        'Insufficient Balance',
        `You need at least ${investmentAmount ? formatMoney(investmentAmount) : 'the minimum amount'} available to invest.`
      );
      return;
    }

    setIsProcessing(true);
    dispatch(processInvestment(investmentAmount));

    if (!error) {
      setTimeout(() => {
        setIsProcessing(false);
        Alert.alert(
          'Investment Successful',
          `You have invested ${formatMoney(investmentAmount)} in ${opportunity?.name}.`
        );
      }, 500);
    }
  };

  if (!opportunity) {
    return (
      <View style={styles.container}>
        <LoadingState />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.name}>{opportunity.name}</Text>
      </View>

      <View style={styles.statsCard}>
        <View style={styles.statRow}>
          <Text style={styles.statLabel}>Expected Annual Return</Text>
          <Text style={styles.statValue}>{opportunity.expectedReturn}%</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.statRow}>
          <Text style={styles.statLabel}>Duration</Text>
          <Text style={styles.statValue}>{opportunity.durationMonths} months</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.statRow}>
          <Text style={styles.statLabel}>Minimum Investment</Text>
          <Text style={styles.statValue}>
            {formatMoney(opportunity.minimumInvestment)}
          </Text>
        </View>
      </View>

      <View style={styles.descriptionCard}>
        <Text style={styles.descriptionTitle}>About this Investment</Text>
        <Text style={styles.descriptionText}>{opportunity.description}</Text>
      </View>

      {balance && (
        <View style={styles.balanceInfo}>
          <Text style={styles.balanceLabel}>Your Available Balance</Text>
          <Text style={styles.balanceValue}>
            {formatMoney(balance.available)}
          </Text>
        </View>
      )}

      <Pressable
        style={({ pressed }) => [
          styles.investButton,
          !canInvest && styles.investButtonDisabled,
          pressed && canInvest && styles.investButtonPressed,
        ]}
        onPress={handleInvest}
        disabled={!canInvest || isProcessing}
      >
        <Text style={styles.investButtonText}>
          {isProcessing
            ? 'Processing...'
            : `Invest ${investmentAmount ? formatMoney(investmentAmount) : ''}`}
        </Text>
      </Pressable>

      {!canInvest && balance && (
        <Text style={styles.insufficientText}>
          Insufficient balance to invest
        </Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 20,
  },
  name: {
    fontSize: 26,
    fontWeight: 700,
    color: '#1a1a2e',
  },
  statsCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  statLabel: {
    fontSize: 14,
    color: '#666',
  },
  statValue: {
    fontSize: 16,
    fontWeight: 600,
    color: '#2d6a4f',
  },
  divider: {
    height: 1,
    backgroundColor: '#eee',
    marginVertical: 4,
  },
  descriptionCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  descriptionTitle: {
    fontSize: 16,
    fontWeight: 600,
    color: '#1a1a2e',
    marginBottom: 8,
  },
  descriptionText: {
    fontSize: 14,
    color: '#444',
    lineHeight: 22,
  },
  balanceInfo: {
    alignItems: 'center',
    marginBottom: 16,
  },
  balanceLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  balanceValue: {
    fontSize: 20,
    fontWeight: 600,
    color: '#1a1a2e',
  },
  investButton: {
    backgroundColor: '#2d6a4f',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  investButtonDisabled: {
    backgroundColor: '#cccccc',
  },
  investButtonPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  investButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 700,
  },
  insufficientText: {
    textAlign: 'center',
    color: '#cc0000',
    fontSize: 13,
    marginTop: 8,
  },
});
