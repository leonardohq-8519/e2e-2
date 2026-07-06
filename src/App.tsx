import './App.css';
import React, {useEffect, useState} from 'react';
import api from './api';
import type { User } from './types';
import { Register } from './components/Register';
import { Login } from './components/Login';
import { Routes, Route, Navigate, useNavigate, Link } from 'react-router-dom';
import { PassengerDashboard } from './components/Dashboard/PassengerDashboard';
import { DriverDashboard } from './components/Dashboard/DriverDashboard';
import { RequestTrip } from './components/RequestTrip';
import { PassengerTripDetail } from './components/TripDetail/PassengerTripDetail';
import { DriverTripDetail } from './components/TripDetail/DriverTripDetail';
import { TripHistory } from './components/TripHistory';

interface DashboardRouterProps {
  user: User;
}

function App(){
  const navigate = useNavigate();

  const [user, setUser] = useState<User | null>(null);

  const [loading, setLoading] = useState<boolean>(true); 

  const fetchCurrentUser = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      setLoading(false);
      return;
    }

    try {
      const response = await api.get('/users/me');
      setUser(response.data);
    } catch (error) {
      console.error("Error al obtener usuario. El token podría estar expirado.", error);
      handleLogout();
    } finally {
      setLoading(false); 
    }
  }

  useEffect(() => {
    fetchCurrentUser();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
    navigate('/login');
  }

  if (loading) {
    return <div style={{ padding: '2rem', textAlign: 'center' }}>Cargando aplicación...</div>;
  }


  const DashboardRouter : React.FC<DashboardRouterProps> = ({ user }) => {
    if (user?.role === 'PASSENGER') return <PassengerDashboard />;
    if (user?.role === 'DRIVER') return <DriverDashboard />;
  };

  return (
    <div className="app-layout">
      <nav className="app-nav" style={{ width: '100%', padding: '1rem', background: '#1c1919', marginBottom: '1rem' }}>
        <h2 style={{color : '#f0eeee'}}>Clon - Uber</h2>
        <div style={{ marginLeft: 'auto' }}>
          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <Link to="/dashboard" style={{ marginRight: '1rem' }}>Perfil</Link>
              <span>¡Bienvenido/a, <strong>{user.firstName}</strong>!</span>
              <button onClick={handleLogout} style={{ padding: '0.3rem 0.6rem', cursor: 'pointer' }}>
                Cerrar Sesión
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', gap: '1rem' }}>
              <Link to="/login">Iniciar Sesión</Link>
              <Link to="/register">Registrarse</Link>
            </div>
          )}
        </div>
      </nav>

      <main className="app-content fade-in" style={{ padding: '1rem' }}>
        <Routes>
          <Route path="/" element={<Navigate to="/search" />} />
          
          <Route path="/register" element={!user ? <Register /> : <Navigate to='/dashboard'/>} />
          <Route path="/login" element={!user ? <Login onLoginSuccess={fetchCurrentUser}/> : <Navigate to='/dashboard'/>} />
          <Route path="/dashboard" element={user ? <DashboardRouter user={user} /> : <Navigate to="/login" />} />
          <Route path="/passenger/request" element={user && user.role === 'PASSENGER' ? <RequestTrip/> : <Navigate to="/login" />} />
          <Route path="/passenger/trip/:id" element={user && user.role === 'PASSENGER' ? <PassengerTripDetail/> : <Navigate to="/login" />} />
          <Route path="/driver/trip/:id" element={user && user.role === 'DRIVER' ? <DriverTripDetail/> : <Navigate to="/login" />} />
          <Route path="/history" element={user ? <TripHistory/> : <Navigate to="/login" />} />
        </Routes>
      </main>
    </div>
  );
}

export default App