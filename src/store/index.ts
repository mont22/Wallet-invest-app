import { configureStore } from '@reduxjs/toolkit';
import walletReducer from './walletSlice';
import opportunitiesReducer from './opportunitiesSlice';

export const store = configureStore({
  reducer: {
    wallet: walletReducer,
    opportunities: opportunitiesReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
