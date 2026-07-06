import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../api';
import type { Trip } from '../../types';

export const DriverTripDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [trip, setTrip] = useState<Trip | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isCompleting, setIsCompleting] = useState(false);

  useEffect(() => {
    const fetchTrip = async () => {
      try {
        const res = await api.get<Trip>(`/trips/${id}`);
        setTrip(res.data);
      } catch (err: any) {
        console.error('Error obteniendo detalle del viaje:', err);
        setError('No se pudo cargar la información del viaje.');
      } finally {
        setLoading(false);
      }
    };

    fetchTrip();
  }, [id]);

  const handleCompleteTrip = async () => {
    setIsCompleting(true);
    try {
      const res = await api.patch<Trip>(`/trips/${id}/complete`);
      setTrip(res.data);
    } catch (err: any) {
      alert(err.response?.data?.error || 'Hubo un error al completar el viaje.');
    } finally {
      setIsCompleting(false);
    }
  };

  if (loading) return <div style={{ padding: '20px', textAlign: 'center' }}>Cargando viaje...</div>;
  if (error || !trip) return <div style={{ padding: '20px', color: 'red', textAlign: 'center' }}>{error || 'Viaje no encontrado'}</div>;

  return (
    <div style={{ maxWidth: '500px', margin: '20px auto', fontFamily: 'sans-serif', padding: '0 15px' }}>
      <button 
        onClick={() => navigate('/dashboard')} 
        style={{ marginBottom: '15px', background: 'none', border: 'none', color: '#007bff', cursor: 'pointer', padding: 0, fontSize: '1rem' }}
      >
        ← Volver al Dashboard
      </button>
      
      <h2>Detalle del Viaje #{trip.id}</h2>
      
      <div style={{ backgroundColor: '#fff', padding: '15px', borderRadius: '8px', border: '1px solid #ddd', marginBottom: '15px' }}>
        <p style={{ margin: '0 0 10px 0' }}>📍 <strong>Origen:</strong> {trip.pickupAddress}</p>
        <p style={{ margin: 0 }}>🏁 <strong>Destino:</strong> {trip.dropoffAddress}</p>
      </div>

      <div style={{ backgroundColor: '#f8f9fa', padding: '15px', borderRadius: '8px', border: '1px solid #ddd', marginBottom: '20px' }}>
        <h3 style={{ margin: '0 0 10px 0', fontSize: '1.1rem' }}>Pasajero</h3>
        <p style={{ margin: 0 }}>👤 {trip.passenger.firstName} {trip.passenger.lastName}</p>
        {trip.passenger.rating > 0 ? (
          <p style={{ margin: '5px 0 0 0' }}>⭐ Rating: {trip.passenger.rating.toFixed(1)}</p>
        ) : (
          <p style={{ margin: '5px 0 0 0', color: '#666' }}>Nuevo usuario (Sin calificación)</p>
        )}
      </div>

      {trip.status === 'IN_PROGRESS' && (
        <button 
          onClick={handleCompleteTrip}
          disabled={isCompleting}
          style={{ 
            width: '100%', 
            padding: '15px', 
            backgroundColor: isCompleting ? '#6c757d' : '#28a745', 
            color: '#fff', 
            border: 'none', 
            borderRadius: '8px', 
            fontSize: '1.1rem', 
            cursor: isCompleting ? 'not-allowed' : 'pointer',
            fontWeight: 'bold'
          }}
        >
          {isCompleting ? 'Procesando...' : 'Completar Viaje ✅'}
        </button>
      )}

      {trip.status === 'COMPLETED' && (
        <div style={{ backgroundColor: '#d4edda', color: '#155724', padding: '20px', borderRadius: '8px', textAlign: 'center', border: '1px solid #c3e6cb' }}>
          <h3 style={{ margin: '0 0 10px 0' }}>¡Viaje Completado Exitosamente! 🎉</h3>
          {trip.completedAt && (
            <p style={{ margin: 0, fontSize: '0.9rem' }}>
              Finalizado el: {new Date(trip.completedAt).toLocaleString('es-PE')}
            </p>
          )}
        </div>
      )}
    </div>
  );
};