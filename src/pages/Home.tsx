import { NavLink } from 'react-router-dom';
import { Text } from '../components/ui/Text';
import { Input } from '../components/ui';

export default function Home() {
  return (
    <>
      <nav style={{ display: 'flex', flexDirection: 'column', width: '1px' }}>
        <NavLink to="/man">
          <Text variant="label">MAN</Text>
        </NavLink>
        <NavLink to="/woman">
          <Text variant="label">WOMAN</Text>
        </NavLink>
        <NavLink to="/kids">
          <Text variant="label">KIDS</Text>
        </NavLink>
      </nav>
      <Input />
    </>
  );
}
