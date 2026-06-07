import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';

const ThemedText = ({ children, style, secondary, ...props }) => {
  const { theme } = useTheme();

  const textColor = secondary ? theme.colors.textSecondary : theme.colors.text;

  return (
    <Text style={[{ color: textColor }, style]} {...props}>
      {children}
    </Text>
  );
};

export default ThemedText;
