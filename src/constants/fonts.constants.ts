import type { TextStyle } from 'react-native';

const fontFamilies = {
  bold: 'IBMPlexSerif-Bold',
  medium: 'IBMPlexSerif-Medium',
  regular: 'IBMPlexSerif-Regular',
  semiBold: 'IBMPlexSerif-SemiBold',
};

const getFontFamily = (fontWeight?: TextStyle['fontWeight']): string => {
  switch (String(fontWeight)) {
    case '500':
      return fontFamilies.medium;
    case '600':
      return fontFamilies.semiBold;
    case '700':
    case '800':
    case '900':
    case 'bold':
      return fontFamilies.bold;
    default:
      return fontFamilies.regular;
  }
};

export { fontFamilies, getFontFamily };
