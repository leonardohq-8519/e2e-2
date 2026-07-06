import { useEffect, useState } from 'react';
import api from '../../api';
import type { Trip, User } from '../../types';

export const DriverDashboard = () => {
  const [driver, setDriver] = useState<User | null>(null);
  const [pendingTrips, setPendingTrips] = useState<Trip[]>([]);
  const [activeTrip, setActiveTrip] = useState<Trip | null>(null);

  useEffect(() => {
    api.get<User>('/users/me').then(res => setDriver(res.data));
    api.get<Trip[]>('/trips/pending').then(res => setPendingTrips(res.data));
    api.get<Trip[]>('/trips/my').then(res => {
      const current = res.data.find(t => t.status === 'IN_PROGRESS');
      if (current) setActiveTrip(current);
    });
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
    <div>
      <h2>Hola, {driver?.firstName} - Rating: {driver?.rating}</h2>
      
      {activeTrip ? (
        <div style={{ border: '2px solid green', padding: '10px' }}>
          <h3>Viaje Activo</h3>
          <p>De: {activeTrip.pickupAddress} a {activeTrip.dropoffAddress}</p>
          <button onClick={() => window.location.href = `/driver/trip/${activeTrip.id}`}>
            Ver detalle para completar
          </button>
        </div>
      ) : (
        <div>
          <h3>Viajes Disponibles</h3>
          {pendingTrips.map(trip => (
            <div key={trip.id}>
              <p>{trip.pickupAddress} - {trip.dropoffAddress}</p>
              <button onClick={() => handleAccept(trip.id)}>Aceptar</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};