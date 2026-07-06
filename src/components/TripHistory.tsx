import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';
import type { Trip, User, Role } from '../types';

export const TripHistory = () => {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [userRole, setUserRole] = useState<Role | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const userRes = await api.get<User>('/users/me');
        const role = userRes.data.role;
        setUserRole(role);

        let tripsRes;
        if (role === 'PASSENGER') {
          tripsRes = await api.get<Trip[]>('/trips');
        } else {
          tripsRes = await api.get<Trip[]>('/trips/my');
        }
        
        setTrips(tripsRes.data);
      } catch (err) {
        console.error('Error cargando historial:', err);
        setError('No se pudo cargar el historial de viajes.');
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  const filteredTrips = trips.filter(trip => 
    statusFilter === 'ALL' ? true : trip.status === statusFilter
  );

  if (loading) return <div style={{ padding: '20px', textAlign: 'center' }}>Cargando historial...</div>;
  if (error) return <div style={{ padding: '20px', color: 'red', textAlign: 'center' }}>{error}</div>;

  return (
    <div style={{ maxWidth: '800px', margin: '30px auto', fontFamily: 'sans-serif', padding: '0 15px' }}>
      <button 
        onClick={() => navigate('/dashboard')} 
        style={{ marginBottom: '15px', background: 'none', border: 'none', color: '#007bff', cursor: 'pointer', padding: 0, fontSize: '1rem' }}
      >
        ← Volver al Dashboard
      </button>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '15px' }}>
        <h2 style={{ margin: 0 }}>Historial de Viajes 🗂️</h2>

        {/* Filtro por estado (Requisito del Punto 7) */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <label style={{ fontWeight: 'bold' }}>Filtrar por estado:</label>
          <select 
            value={statusFilter} 
            onChange={(e) => setStatusFilter(e.target.value)}
            style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc', backgroundColor: '#fff' }}
          >
            <option value="ALL">Todos</option>
            <option value="COMPLETED">Completados</option>
            <option value="IN_PROGRESS">En Progreso</option>
            <option value="PENDING">Pendientes</option>
          </select>
        </div>
      </div>

      {filteredTrips.length === 0 ? (
        <div style={{ padding: '40px', textAlign: 'center', backgroundColor: '#f8f9fa', borderRadius: '8px', border: '1px dashed #ccc', color: '#666' }}>
          No se encontraron viajes con el estado seleccionado.
        </div>
      ) : (
        <div style={{ overflowX: 'auto', backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ backgroundColor: '#f4f4f4', borderBottom: '2px solid #ddd' }}>
                <th style={{ padding: '15px' }}>ID</th>
                <th style={{ padding: '15px' }}>Fecha</th>
                <th style={{ padding: '15px' }}>Ruta</th>
                <th style={{ padding: '15px' }}>Estado</th>
                <th style={{ padding: '15px' }}>Acción</th>
              </tr>
            </thead>
            <tbody>
              {filteredTrips.map(trip => (
                <tr key={trip.id} style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>#{trip.id}</td>
                  <td style={{ padding: '15px' }}>
                    {new Date(trip.requestedAt).toLocaleDateString('es-PE')}
                  </td>
                  <td style={{ padding: '15px' }}>
                    <div style={{ fontSize: '0.9rem', marginBottom: '4px' }}>📍 {trip.pickupAddress}</div>
                    <div style={{ fontSize: '0.9rem' }}>🏁 {trip.dropoffAddress}</div>
                  </td>
                  <td style={{ padding: '15px' }}>
                    <span style={{
                      padding: '5px 10px',
                      borderRadius: '12px',
                      fontSize: '0.8rem',
                      fontWeight: 'bold',
                      backgroundColor: trip.status === 'COMPLETED' ? '#d4edda' : 
                                       trip.status === 'IN_PROGRESS' ? '#cce5ff' : '#fff3cd',
                      color: trip.status === 'COMPLETED' ? '#155724' : 
                             trip.status === 'IN_PROGRESS' ? '#004085' : '#856404'
                    }}>
                      {trip.status}
                    </span>
                  </td>
                  <td style={{ padding: '15px' }}>
                    <Link 
                      to={userRole === 'PASSENGER' ? `/passenger/trip/${trip.id}` : `/driver/trip/${trip.id}`}
                      style={{ color: '#007bff', textDecoration: 'none', fontWeight: '500' }}
                    >
                      Ver detalle →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};