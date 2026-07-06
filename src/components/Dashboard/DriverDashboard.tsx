import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api';
import type { Trip, User } from '../../types';

export const DriverDashboard = () => {
  const [driver, setDriver] = useState<User | null>(null);
  const [pendingTrips, setPendingTrips] = useState<Trip[]>([]);
  const [activeTrip, setActiveTrip] = useState<Trip | null>(null);
  const navigate = useNavigate(); // 2. Inicializar hook

  const fetchDashboardData = () => {
    api.get<User>('/users/me').then(res => setDriver(res.data));
    api.get<Trip[]>('/trips/pending').then(res => setPendingTrips(res.data));
    api.get<Trip[]>('/trips/my').then(res => {
      const current = res.data.find(t => t.status === 'IN_PROGRESS');
      if (current) setActiveTrip(current);
    });
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handleAccept = async (tripId: number) => {
    try {
      const res = await api.patch<Trip>(`/trips/${tripId}/accept`);
      setActiveTrip(res.data);
      setPendingTrips(prev => prev.filter(t => t.id !== tripId));
    } catch (error) {
      alert('Error aceptando viaje. Asegúrate de estar disponible.');
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '20px auto', fontFamily: 'sans-serif' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Hola, {driver?.firstName} 🚗</h2>
        <span style={{ backgroundColor: '#ffc107', padding: '5px 10px', borderRadius: '15px', fontWeight: 'bold' }}>
          Rating: ⭐ {driver?.rating.toFixed(1)}
        </span>
      </div>
      
      {activeTrip ? (
        <div style={{ border: '2px solid #28a745', borderRadius: '8px', padding: '20px', marginTop: '20px', backgroundColor: '#f8fff9' }}>
          <h3 style={{ margin: '0 0 15px 0', color: '#28a745' }}>🟢 Tienes un viaje activo</h3>
          <p><strong>De:</strong> {activeTrip.pickupAddress}</p>
          <p><strong>A:</strong> {activeTrip.dropoffAddress}</p>
          
          <button 
            onClick={() => navigate(`/driver/trip/${activeTrip.id}`)}
            style={{ marginTop: '10px', width: '100%', padding: '12px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '1rem' }}
          >
            Ver detalle para completar →
          </button>
        </div>
      ) : (
        <div style={{ marginTop: '30px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
            <h3 style={{ margin: 0 }}>Viajes Disponibles</h3>
            {/* Botón útil para buscar nuevos viajes sin recargar la página entera */}
            <button onClick={fetchDashboardData} style={{ cursor: 'pointer', padding: '5px 10px' }}>
              🔄 Refrescar
            </button>
          </div>

          {pendingTrips.length === 0 ? (
            <p style={{ color: '#666', textAlign: 'center', padding: '20px', border: '1px dashed #ccc' }}>No hay viajes pendientes en este momento.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              {pendingTrips.map(trip => (
                <div key={trip.id} style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <p style={{ margin: '0 0 5px 0' }}>📍 {trip.pickupAddress}</p>
                    <p style={{ margin: 0 }}>🏁 {trip.dropoffAddress}</p>
                  </div>
                  <button 
                    onClick={() => handleAccept(trip.id)}
                    style={{ padding: '10px 20px', backgroundColor: '#000', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}
                  >
                    Aceptar
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};