import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

interface LoadingStateProps {
  color?: string;
}

export function LoadingState({ color = '#1a1a2e' }: LoadingStateProps) {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={color} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
});
