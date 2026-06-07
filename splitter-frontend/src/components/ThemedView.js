import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';

const ThemedView = ({ children, style, ...props }) => {
  const { theme } = useTheme();

  return (
    <View
      style={[{ backgroundColor: theme.colors.background }, style]}
      {...props}
    >
      {children}
    </View>
  );
};

export default ThemedView;
