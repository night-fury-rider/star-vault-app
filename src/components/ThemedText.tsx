import React from 'react';
import { StyleSheet, Text as NativeText, type TextProps } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { getFontFamily } from '../constants/fonts.constants';

const Text = ({ style, ...props }: TextProps): React.JSX.Element => {
  const { colors: themeColors } = useTheme();
  const fontWeight = StyleSheet.flatten(style)?.fontWeight;

  return (
    <NativeText
      {...props}
      style={[
        { color: themeColors.text },
        style,
        { fontFamily: getFontFamily(fontWeight), fontWeight: 'normal' },
      ]}
    />
  );
};

export { Text };
