import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import type { User } from '../types';

export const Login = ({ onLoginSuccess }: { onLoginSuccess?: () => void }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const authRes = await api.post('/auth/login', { email, password });
      localStorage.setItem('token', authRes.data.token);

      const userRes = await api.get<User>('/users/me');

    if (onLoginSuccess) {
        onLoginSuccess();
    }
      
      if (userRes.data.role === 'PASSENGER') {
        navigate('/passenger/dashboard');
      } else {
        navigate('/driver/dashboard');
      }
    } catch (error) {
      console.error('Error de credenciales');
    }
  };

  return (
    <form onSubmit={handleLogin}>
      <input type="email" value={email} onChange={e => setEmail(e.target.value)} required />
      <input type="password" value={password} onChange={e => setPassword(e.target.value)} required />
      <button type="submit">Iniciar Sesión</button>
    </form>
  );
};