import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import type { User, Trip } from '../types';

export const RequestTrip = () => {
  const [pickupAddress, setPickupAddress] = useState('');
  const [dropoffAddress, setDropoffAddress] = useState('');
  const [availableDrivers, setAvailableDrivers] = useState<User[]>([]);
  const [loadingDrivers, setLoadingDrivers] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAvailableDrivers = async () => {
      try {
        const res = await api.get<User[]>('/drivers/available');
        setAvailableDrivers(res.data);
      } catch (err) {
        console.error('Error obteniendo conductores:', err);
        setError('No se pudo cargar la lista de conductores.');
      } finally {
        setLoadingDrivers(false);
      }
    };

    fetchAvailableDrivers();
  }, []);

  const handleRequestTrip = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const res = await api.post<Trip>('/trips', {
        pickupAddress,
        dropoffAddress
      });
      
      navigate(`/passenger/trip/${res.data.id}`);
    } catch (err: any) {
      console.error('Error creando viaje:', err);
      setError(err.response?.data?.error || 'Hubo un error al solicitar el viaje.');
      setIsSubmitting(false);
    }
  };

  return (
    <div style={{ maxWidth: '500px', margin: '40px auto', padding: '20px', fontFamily: 'sans-serif' }}>
      <button 
        onClick={() => navigate('/dashboard')} 
        style={{ marginBottom: '20px', background: 'none', border: 'none', color: '#007bff', cursor: 'pointer', padding: 0 }}
      >
        ← Volver al Dashboard
      </button>

      <h2>Solicitar un Viaje 🚖</h2>

      <div style={{ marginBottom: '25px', padding: '15px', backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
        <h3 style={{ margin: '0 0 10px 0', fontSize: '1.1rem' }}>Conductores Disponibles en tu zona</h3>
        {loadingDrivers ? (
          <p style={{ margin: 0, color: '#666' }}>Buscando conductores...</p>
        ) : availableDrivers.length > 0 ? (
          <ul style={{ margin: 0, paddingLeft: '20px', color: '#333' }}>
            {availableDrivers.map(driver => (
              <li key={driver.id}>
                <strong>{driver.firstName} {driver.lastName}</strong> - ⭐ {driver.rating.toFixed(1)}
              </li>
            ))}
          </ul>
        ) : (
          <p style={{ margin: 0, color: '#d9534f' }}>
            Actualmente no hay conductores disponibles. Tu viaje quedará en espera.
          </p>
        )}
      </div>

      {error && <div style={{ color: 'red', marginBottom: '15px' }}>{error}</div>}

      <form onSubmit={handleRequestTrip} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Punto de Recojo (Origen):</label>
          <input 
            type="text" 
            value={pickupAddress} 
            onChange={e => setPickupAddress(e.target.value)} 
            placeholder="Ej. Av. Javier Prado 100"
            required 
            style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }}
          />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Destino:</label>
          <input 
            type="text" 
            value={dropoffAddress} 
            onChange={e => setDropoffAddress(e.target.value)} 
            placeholder="Ej. Miraflores, Lima"
            required 
            style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }}
          />
        </div>

        <button 
          type="submit" 
          disabled={isSubmitting}
          style={{ 
            marginTop: '10px', 
            padding: '15px', 
            backgroundColor: isSubmitting ? '#666' : '#000', 
            color: '#fff', 
            border: 'none', 
            borderRadius: '8px', 
            fontSize: '1.1rem', 
            cursor: isSubmitting ? 'not-allowed' : 'pointer' 
          }}
        >
          {isSubmitting ? 'Solicitando...' : 'Confirmar Viaje'}
        </button>
      </form>
    </div>
  );
};