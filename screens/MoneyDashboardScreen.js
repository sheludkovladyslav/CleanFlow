import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const MoneyDashboardScreen = () => {
  return (
    <View style={styles.container}>
      <Text>Money Dashboard Screen</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default MoneyDashboardScreen;