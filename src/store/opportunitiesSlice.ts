import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { fetchOpportunities } from '../api/mockApi';
import { Opportunity } from '../types';

interface OpportunitiesState {
  items: Opportunity[];
  isLoading: boolean;
  error: string | null;
}

const initialState: OpportunitiesState = {
  items: [],
  isLoading: false,
  error: null,
};

export const loadOpportunities = createAsyncThunk(
  'opportunities/load',
  async () => {
    return await fetchOpportunities();
  }
);

const opportunitiesSlice = createSlice({
  name: 'opportunities',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(loadOpportunities.pending, (state) => {
      state.isLoading = true;
      state.error = null;
    });
    builder.addCase(loadOpportunities.fulfilled, (state, action) => {
      state.isLoading = false;
      state.items = action.payload;
    });
    builder.addCase(loadOpportunities.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.error.message ?? 'Failed to load opportunities';
    });
  },
});

export default opportunitiesSlice.reducer;
