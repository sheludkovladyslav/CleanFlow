import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const NewCleaningScreen = () => {
  return (
    <View style={styles.container}>
      <Text>New Cleaning Screen</Text>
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

export default NewCleaningScreen;