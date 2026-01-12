export type RootStackParamList = {
  Home: undefined;
  Wallet: undefined;
  OpportunityDetails: { opportunityId: string };
};

// Extend the global namespace for React Navigation
declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
