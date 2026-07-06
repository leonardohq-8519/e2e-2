import { useState } from 'react';
import api from '../api';

interface RatingFormProps {
  tripId: number;
  onRateSuccess: () => void;
}

export const RatingForm: React.FC<RatingFormProps> = ({ tripId, onRateSuccess }) => {
  const [rating, setRating] = useState<number>(5);
  const [comment, setComment] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      await api.post(`/trips/${tripId}/rate`, {
        rating,
        comment: comment.trim() === '' ? undefined : comment
      });
      
      onRateSuccess();
    } catch (err: any) {
      console.error('Error enviando calificación:', err);
      setError(err.response?.data?.error || 'Hubo un error al calificar el viaje.');
      setIsSubmitting(false);
    }
  };

  return (
    <div style={{ marginTop: '20px', padding: '15px', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h3>Califica tu viaje ⭐</h3>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <div>
          <label>Estrellas (1-5): </label>
          <select 
            value={rating} 
            onChange={(e) => setRating(Number(e.target.value))}
            style={{ padding: '5px' }}
          >
            {[5, 4, 3, 2, 1].map(num => (
              <option key={num} value={num}>{num} Estrellas</option>
            ))}
          </select>
        </div>

        <div>
          <label style={{ display: 'block' }}>Comentario (opcional):</label>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="¿Qué tal estuvo el viaje?"
            style={{ width: '100%', padding: '8px', marginTop: '5px', borderRadius: '4px' }}
            rows={3}
          />
        </div>

        <button 
          type="submit" 
          disabled={isSubmitting}
          style={{ padding: '10px', backgroundColor: '#000', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          {isSubmitting ? 'Enviando...' : 'Enviar Calificación'}
        </button>
      </form>
    </div>
  );
};