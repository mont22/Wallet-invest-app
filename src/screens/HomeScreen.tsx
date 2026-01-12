import React, { useEffect } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { loadBalance } from '../store/walletSlice';
import { loadOpportunities } from '../store/opportunitiesSlice';
import { RootStackParamList } from '../navigation/types';
import {
  BalanceSummary,
  EmptyState,
  LoadingState,
  OpportunityCard,
} from '../components';
import { Opportunity } from '../types';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

export default function HomeScreen() {
  const navigation = useNavigation<NavigationProp>();
  const dispatch = useAppDispatch();

  const { balance, isLoading: balanceLoading } = useAppSelector(
    (state) => state.wallet
  );
  const { items: opportunities, isLoading: opportunitiesLoading } =
    useAppSelector((state) => state.opportunities);

  useEffect(() => {
    dispatch(loadBalance());
    dispatch(loadOpportunities());
  }, [dispatch]);

  const isLoading = balanceLoading || opportunitiesLoading;

  const handleOpportunityPress = (opportunity: Opportunity) => {
    navigation.navigate('OpportunityDetails', { opportunityId: opportunity.id });
  };

  const handleWalletPress = () => {
    navigation.navigate('Wallet');
  };

  const renderHeader = () => (
    <View>
      {balance && <BalanceSummary balance={balance} />}

      <Pressable style={styles.walletButton} onPress={handleWalletPress}>
        <Text style={styles.walletButtonText}>View Wallet</Text>
      </Pressable>

      <Text style={styles.sectionTitle}>Investment Opportunities</Text>
    </View>
  );

  const renderOpportunity = ({ item }: { item: Opportunity }) => (
    <OpportunityCard
      opportunity={item}
      onPress={() => handleOpportunityPress(item)}
    />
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
        data={opportunities}
        keyExtractor={(item) => item.id}
        renderItem={renderOpportunity}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={
          !opportunitiesLoading ? (
            <EmptyState message="No investment opportunities available" />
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
  walletButton: {
    backgroundColor: '#2d6a4f',
    marginHorizontal: 16,
    marginBottom: 24,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  walletButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 600,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 700,
    color: '#1a1a2e',
    marginHorizontal: 16,
    marginBottom: 12,
  },
});
