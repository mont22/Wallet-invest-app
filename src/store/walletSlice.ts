import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { fetchBalance, fetchTransactions } from '../api/mockApi';
import { Balance, Money, Transaction } from '../types';
import {
  addMoney,
  createMoney,
  hasSufficientFunds,
  subtractMoney,
} from '../utils/money';

interface WalletState {
  balance: Balance | null;
  transactions: Transaction[];
  isLoading: boolean;
  error: string | null;
}

const initialState: WalletState = {
  balance: null,
  transactions: [],
  isLoading: false,
  error: null,
};

export const loadBalance = createAsyncThunk('wallet/loadBalance', async () => {
  return await fetchBalance();
});

export const loadTransactions = createAsyncThunk(
  'wallet/loadTransactions',
  async () => {
    return await fetchTransactions();
  }
);

const walletSlice = createSlice({
  name: 'wallet',
  initialState,
  reducers: {
    processInvestment: (state, action: PayloadAction<Money>) => {
      const investAmount = action.payload;

      if (!state.balance) {
        state.error = 'Balance not loaded';
        return;
      }

      if (!hasSufficientFunds(state.balance.available, investAmount)) {
        state.error = 'Insufficient available balance';
        return;
      }

      state.balance = {
        available: subtractMoney(state.balance.available, investAmount),
        invested: addMoney(state.balance.invested, investAmount),
      };

      const transaction: Transaction = {
        id: `txn-${Date.now()}`,
        type: 'INVEST',
        amount: investAmount,
        createdAt: new Date().toISOString(),
      };

      state.transactions = [transaction, ...state.transactions];
      state.error = null;
    },

    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(loadBalance.pending, (state) => {
      state.isLoading = true;
      state.error = null;
    });
    builder.addCase(loadBalance.fulfilled, (state, action) => {
      state.isLoading = false;
      state.balance = action.payload;
    });
    builder.addCase(loadBalance.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.error.message ?? 'Failed to load balance';
    });

    builder.addCase(loadTransactions.pending, (state) => {
      state.isLoading = true;
      state.error = null;
    });
    builder.addCase(loadTransactions.fulfilled, (state, action) => {
      state.isLoading = false;
      const localTransactions = state.transactions.filter(
        (txn) => txn.id.startsWith('txn-') && !isNaN(Number(txn.id.replace('txn-', '')))
      );
      const apiTransactions = action.payload;
      const apiIds = new Set(apiTransactions.map((txn) => txn.id));
      const uniqueLocalTransactions = localTransactions.filter(
        (txn) => !apiIds.has(txn.id)
      );
      const allTransactions = [...uniqueLocalTransactions, ...apiTransactions];
      state.transactions = allTransactions.sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
    });
    builder.addCase(loadTransactions.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.error.message ?? 'Failed to load transactions';
    });
  },
});

export const { processInvestment, clearError } = walletSlice.actions;
export default walletSlice.reducer;
