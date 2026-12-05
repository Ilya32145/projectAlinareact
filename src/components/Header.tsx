import { NavLink } from 'react-router-dom';
import { useAuth } from '../app/AuthContext';
import { Dropdown } from './ui/DropDown';
import { AlignLeftOutlined, HeartOutlined, ShoppingOutlined } from '@ant-design/icons';
import { Avatar } from './ui/Avatar';
import { Button } from './ui';
import { Icon } from './ui/Icon';
import { Text } from './ui/Text';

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
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 16, // расстояние между сердцем, Cart и аватаром
          flexShrink: 0,
        }}
      >
        <Button
          variant="outline"
          shape="circle"
          color="#222"
          icon={<HeartOutlined style={{ fontSize: 20, color: 'white' }} />}
          style={{ width: 40, height: 40, borderWidth: 5, background: '#222' }}
          aria-label="Избранное"
          onClick={() => alert('Прив')}
        />

        <div style={{ display: 'flex' }}>
          <Button onClick={() => alert('Привет')} style={{ borderRadius: '50px', padding: '18px' }}>
            <Text variant="body">Cart</Text>
          </Button>
          <Button
            variant="outline"
            shape="circle"
            color="#222"
            icon={<ShoppingOutlined style={{ fontSize: 20 }} />}
            style={{
              width: 40,
              height: 40,
              borderWidth: 5,
              background: '#fff',
              marginLeft: -14, // насколько круг налезает на Cart
              position: 'relative', // нужно, чтобы сработал zIndex
              zIndex: 1, // круг поверх Cart
            }}
            aria-label="Сумка"
          />
        </div>

        <Avatar size={40} />
      </div>
    </header>
  );
}
