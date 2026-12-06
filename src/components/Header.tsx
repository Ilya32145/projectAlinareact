import { NavLink } from 'react-router-dom';
import { useAuth } from '../app/AuthContext';
import { Dropdown } from './ui/DropDown';
import { AlignLeftOutlined } from '@ant-design/icons';
import { Icon } from './ui/Icon';
import { Text } from './ui/Text';
import Button from './ui';

export function Header() {
  const { logout } = useAuth();

  return (
    <header className="header">
      {/* Левая часть */}
      <nav
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '20px',
          flexShrink: 0,
        }}
      >
        <Dropdown
          variant="text"
          onSelect={(key) => {
            if (key === 'logout') logout();
          }}
          items={[
            { key: 'settings', label: 'Настройки' },
            { key: 'logout', label: 'Выйти', danger: true },
          ]}
          icon={<AlignLeftOutlined style={{ fontSize: 24 }} />}
        />

        <NavLink to="/">
          <Text variant="body">Home</Text>
        </NavLink>

        <NavLink to="/about">
          <Text variant="body">Collections</Text>
        </NavLink>
      </nav>

      {/* Правая часть */}
      <Icon src="/diamond.png" size={60} />
      <Button variant="primary" size="md">
        Выйти
      </Button>
    </header>
  );
}
