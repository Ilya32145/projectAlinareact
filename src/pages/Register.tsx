import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { SignUpMenu } from '../components/forms/SignUpMenu';
import { useAuth } from '../app/AuthContext';
import type { User } from '../shared/types/User';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);

  const onRegister = async (u: User) => {
    const err = await register(u);
    if (err) setError(err);
    else navigate('/login');
  };

  return (
    <>
      {error && <h1>{error}</h1>}
      <SignUpMenu onLogin={onRegister} isRegister />
      <Link to="/login">Уже есть аккаунт? Войти</Link>
    </>
  );
}
