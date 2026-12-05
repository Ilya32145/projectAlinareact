import type { ThemeConfig } from 'antd';

export const uiTheme: ThemeConfig = {
  token: {
    colorPrimary: '#222',
    colorError: '#EF4444',
    colorSuccess: '#22C55E',
    colorWarning: '#F59E0B',
    borderRadius: 8,
    fontFamily: "'Beatrice', system-ui, sans-serif",
  },
  components: {
    Button: {
      defaultShadow: 'none',
      primaryShadow: 'none',
      dangerShadow: 'none',
    },
  },
};
