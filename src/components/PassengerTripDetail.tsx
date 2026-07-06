/*
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api';
import type { Trip } from '../types';

export const PassengerTripDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [trip, setTrip] = useState<Trip | null>(null);

  useEffect(() => {
    const fetchTrip = async () => {
      try {
        const res = await api.get<Trip>(`/trips/${id}`);
        setTrip(res.data);
      } catch (error) {
        console.error('Error obteniendo viaje');
      }
    };

    fetchTrip();

    const interval = setInterval(() => {
      setTrip((currentTrip) => {
        if (currentTrip && (currentTrip.status === 'PENDING' || currentTrip.status === 'IN_PROGRESS')) {
          fetchTrip();
        }
        return currentTrip;
      });
    }, 4000);

    return () => clearInterval(interval);
  }, [id]);

  if (!trip) return <p>Cargando...</p>;

  return (
    <div>
      <h2>Detalle del Viaje {trip.id}</h2>
      <p>Estado: {trip.status}</p>
      <p>Origen: {trip.pickupAddress}</p>
      <p>Destino: {trip.dropoffAddress}</p>
      
      {trip.driver ? (
        <p>Conductor: {trip.driver.firstName} (Rating: {trip.driver.rating})</p>
      ) : (
        <p>Buscando conductor...</p>
      )}

      {trip.status === 'COMPLETED' && trip.passengerRating === null && (
        <RatingForm tripId={trip.id} /> 
      )}
    </div>
  );
};

*/