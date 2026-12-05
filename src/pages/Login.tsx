import { useState } from 'react';
import { Link } from 'react-router-dom';
import { SignUpMenu } from '../components/forms/SignUpMenu';
import { useAuth } from '../app/AuthContext';
import type { User } from '../shared/types/User';

export default function Login() {
  const { login } = useAuth();
  const [error, setError] = useState<string | null>(null);

  const onLogin = async (u: User, remember: boolean) => {
    setError(await login(u, remember));
  };

  return (
    <>
      {error && <h1>{error}</h1>}
      <SignUpMenu onLogin={onLogin} />
      <Link to="/register">Нет аккаунта? Зарегистрироваться</Link>
    </>
  );
}
