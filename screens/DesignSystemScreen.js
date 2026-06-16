import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const DesignSystemScreen = () => {
  return (
    <View style={styles.container}>
      <Text>Design System Screen</Text>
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

export default DesignSystemScreen;