import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../../api';
import type { User, Trip } from '../../types';

export const PassengerDashboard = () => {
  const [user, setUser] = useState<User | null>(null);
  const [trips, setTrips] = useState<Trip[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [userRes, tripsRes] = await Promise.all([
          api.get<User>('/users/me'),
          api.get<Trip[]>('/trips')
        ]);
        
        setUser(userRes.data);
        setTrips(tripsRes.data);
      } catch (err) {
        console.error('Error cargando el dashboard:', err);
        setError('No se pudo cargar la información del perfil o de los viajes.');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const renderStatusBadge = (status: string) => {
    let backgroundColor = '#e0e0e0';
    let color = '#333';

    switch (status) {
      case 'PENDING':
        backgroundColor = '#ffc107'; // Amarillo/Ámbar
        color = '#000';
        break;
      case 'IN_PROGRESS':
        backgroundColor = '#007bff'; // Azul
        color = '#fff';
        break;
      case 'COMPLETED':
        backgroundColor = '#28a745'; // Verde
        color = '#fff';
        break;
    }

    return (
      <span style={{
        padding: '5px 10px',
        borderRadius: '12px',
        fontSize: '0.85rem',
        fontWeight: 'bold',
        backgroundColor,
        color,
        display: 'inline-block'
      }}>
        {status}
      </span>
    );
  };

  if (loading) return <div style={{ padding: '20px', textAlign: 'center' }}>Cargando panel del pasajero...</div>;
  if (error) return <div style={{ padding: '20px', color: 'red', textAlign: 'center' }}>{error}</div>;

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px', fontFamily: 'sans-serif' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '1.8rem' }}>Hola, {user?.firstName} {user?.lastName} 👋</h1>
          <p style={{ margin: '5px 0 0 0', color: '#666' }}>{user?.email}</p>
        </div>
        <button 
          onClick={() => {
            localStorage.removeItem('token');
            navigate('/login');
          }}
          style={{ padding: '6px 12px', backgroundColor: '#f44336', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          Cerrar Sesión
        </button>
      </div>

      <button
        onClick={() => navigate('/passenger/request')}
        style={{
          width: '100%',
          padding: '15px',
          backgroundColor: '#000',
          color: '#fff',
          border: 'none',
          borderRadius: '8px',
          fontSize: '1.1rem',
          fontWeight: 'bold',
          cursor: 'pointer',
          marginBottom: '35px',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
        }}
      >
        🚖 Pedir un Viaje Nuevo
      </button>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
        <h2 style={{ fontSize: '1.3rem', margin: 0 }}>Historial de Viajes</h2>
        <Link to="/history" style={{ color: '#007bff', fontSize: '0.9rem', textDecoration: 'none' }}>Ver todo el historial</Link>
      </div>

      {trips.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '30px', border: '1px dashed #ccc', borderRadius: '8px', color: '#777' }}>
          No tienes viajes registrados aún. ¡Pide tu primer viaje ahora!
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {trips.map((trip) => (
            <div
              key={trip.id}
              style={{
                border: '1px solid #e0e0e0',
                borderRadius: '8px',
                padding: '15px',
                backgroundColor: '#fff',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                boxShadow: '0 2px 4px rgba(0,0,0,0.02)'
              }}
            >
              <div>
                <p style={{ margin: '0 0 6px 0', fontSize: '0.95rem' }}>
                  📍 <strong>Origen:</strong> {trip.pickupAddress}
                </p>
                <p style={{ margin: '0 0 10px 0', fontSize: '0.95rem' }}>
                  🏁 <strong>Destino:</strong> {trip.dropoffAddress}
                </p>
                <small style={{ color: '#888' }}>
                  {new Date(trip.requestedAt).toLocaleString('es-PE', { dateStyle: 'short', timeStyle: 'short' })}
                </small>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '12px' }}>
                {renderStatusBadge(trip.status)}

                <Link
                  to={`/passenger/trip/${trip.id}`}
                  style={{
                    fontSize: '0.9rem',
                    color: '#007bff',
                    textDecoration: 'none',
                    fontWeight: '500'
                  }}
                >
                  Ver detalles →
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};