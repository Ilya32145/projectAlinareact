import { RouterProvider } from 'react-router-dom';
import { router } from './Router';
import { AuthProvider } from './AuthContext';
import { ConfigProvider } from 'antd';
import { uiTheme } from '../components/ui';

export default function App() {
  return (
    <ConfigProvider theme={uiTheme}>
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </ConfigProvider>
  );
}
