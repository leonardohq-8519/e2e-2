import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api';
import type { Role, User } from '../types';

export const Register = () => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<Role>('PASSENGER');
  
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres');
      return;
    }

    try {
      const authRes = await api.post('/auth/register', {
        firstName,
        lastName,
        email,
        password,
        role
      });

      localStorage.setItem('token', authRes.data.token);

      const userRes = await api.get<User>('/users/me');
      
      if (userRes.data.role === 'PASSENGER') {
        navigate('/passenger/dashboard');
      } else if (userRes.data.role === 'DRIVER') {
        navigate('/driver/dashboard');
      }
    } catch (err: any) {
      console.error('Error en el registro:', err);
      setError(err.response?.data?.error || 'Hubo un error al registrar el usuario. Intenta de nuevo.');
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '0 auto', padding: '20px' }}>
      <h2>Crear Cuenta</h2>
      
      {error && <div style={{ color: 'red', marginBottom: '10px' }}>{error}</div>}
      
      <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        
        <div>
          <label>Nombre:</label>
          <input 
            type="text" 
            value={firstName} 
            onChange={e => setFirstName(e.target.value)} 
            required 
            style={{ width: '100%', padding: '8px' }}
          />
        </div>

        <div>
          <label>Apellido:</label>
          <input 
            type="text" 
            value={lastName} 
            onChange={e => setLastName(e.target.value)} 
            required 
            style={{ width: '100%', padding: '8px' }}
          />
        </div>

        <div>
          <label>Correo Electrónico:</label>
          <input 
            type="email" 
            value={email} 
            onChange={e => setEmail(e.target.value)} 
            required 
            style={{ width: '100%', padding: '8px' }}
          />
        </div>

        <div>
          <label>Contraseña:</label>
          <input 
            type="password" 
            value={password} 
            onChange={e => setPassword(e.target.value)} 
            required 
            minLength={6}
            style={{ width: '100%', padding: '8px' }}
          />
        </div>

        <div>
          <label>Rol:</label>
          <select 
            value={role} 
            onChange={e => setRole(e.target.value as Role)} 
            style={{ width: '100%', padding: '8px' }}
          >
            <option value="PASSENGER">Pasajero</option>
            <option value="DRIVER">Conductor</option>
          </select>
        </div>

        <button type="submit" style={{ padding: '10px', backgroundColor: '#000', color: '#fff', border: 'none', cursor: 'pointer' }}>
          Registrarse
        </button>
      </form>

      <p style={{ marginTop: '20px', textAlign: 'center' }}>
        ¿Ya tienes cuenta? <Link to="/login">Inicia sesión aquí</Link>
      </p>
    </div>
  );
};