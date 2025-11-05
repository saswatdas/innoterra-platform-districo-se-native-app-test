import React from 'react';
import { View, StyleSheet } from 'react-native';

const VerticalLineSeparator = () => {
  return <View style={styles.separator} />;
};

const styles = StyleSheet.create({
  separator: {
    width: 1,
    height: '100%',
    backgroundColor: 'green', // Customize the color
  },
});

export default VerticalLineSeparator;