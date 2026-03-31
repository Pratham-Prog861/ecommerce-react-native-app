type ThemeColors = { text: string; background: string; tint: string; tabIconDefault: string; tabIconSelected: string };

const tintColorLight = '#0F172A';
const tintColorDark = '#fff';

const Colors: { light: ThemeColors; dark: ThemeColors } = {
  light: {
    text: '#111827',
    background: '#fff',
    tint: tintColorLight,
    tabIconDefault: '#9CA3AF',
    tabIconSelected: tintColorLight,
  },
  dark: {
    text: '#fff',
    background: '#000',
    tint: tintColorDark,
    tabIconDefault: '#9CA3AF',
    tabIconSelected: tintColorDark,
  },
};

export default Colors;
