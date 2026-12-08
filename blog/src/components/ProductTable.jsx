import React from 'react';
import { ShoppingCart, Star, CheckCircle } from 'lucide-react';

export default function ProductTable() {
  const products = [
    {
      name: 'Maxshine M8S V2',
      category: 'Mejor para Principiantes',
      power: '900W',
      orbit: '8mm',
      price: '$$',
      rating: 4.6,
      link: 'https://amzn.to/3EXAMPLE_MAXSHINE',
      features: ['Excelente balance', 'Protección contra sobrecargas', 'Muy segura para principiantes'],
      badgeColor: 'var(--secondary)'
    },
    {
      name: 'TORQ TORQX (Chemical Guys)',
      category: 'Mejor Ergonomía',
      power: '700W',
      orbit: '8mm',
      price: '$$$',
      rating: 4.7,
      link: 'https://amzn.to/3EXAMPLE_TORQ',
      features: ['Arranque suave electrónico', 'Distribución de peso óptima', 'Gran durabilidad'],
      badgeColor: 'var(--primary)'
    },
    {
      name: 'Rupes LHR15 Mark III',
      category: 'La Elección Profesional',
      power: '500W',
      orbit: '15mm',
      price: '$$$$$',
      rating: 4.9,
      link: 'https://amzn.to/3EXAMPLE_RUPES',
      features: ['Sin vibración', 'Órbita de 15mm para cortes rápidos', 'Gatillo progresivo de velocidad'],
      badgeColor: '#ef4444'
    }
  ];

  return (
    <div className="glass-panel" style={{
      padding: '40px',
      margin: '0 auto 50px auto',
      maxWidth: '1200px',
      width: 'calc(100% - 40px)',
    }}>
      <div style={{ textAlign: 'center', marginBottom: '35px' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '10px' }} className="text-gradient">
          Comparativa de las <span className="text-gradient-orange">Mejores Pulidoras</span> del Mercado
        </h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '1rem', maxWidth: '600px', margin: '0 auto' }}>
          La pulidora de Doble Acción (DA) es la herramienta más segura para eliminar marcas de remolinos sin quemar la pintura.
        </p>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table style={{
          width: '100%',
          borderCollapse: 'collapse',
          textAlign: 'left',
          fontSize: '0.95rem'
        }}>
          <thead>
            <tr style={{ borderBottom: '2px solid rgba(255,255,255,0.08)' }}>
              <th style={{ padding: '16px 20px', color: 'var(--text-muted)' }}>Pulidora</th>
              <th style={{ padding: '16px 20px', color: 'var(--text-muted)' }}>Potencia</th>
              <th style={{ padding: '16px 20px', color: 'var(--text-muted)' }}>Órbita / Tiro</th>
              <th style={{ padding: '16px 20px', color: 'var(--text-muted)' }}>Calificación</th>
              <th style={{ padding: '16px 20px', color: 'var(--text-muted)' }}>Precio</th>
              <th style={{ padding: '16px 20px', color: 'var(--text-muted)' }}>Características clave</th>
              <th style={{ padding: '16px 20px', color: 'var(--text-muted)', textAlign: 'right' }}>Ficha Técnica</th>
            </tr>
          </thead>
          <tbody>
            {products.map((prod, index) => (
              <tr key={index} style={{
                borderBottom: '1px solid rgba(255,255,255,0.05)',
                backgroundColor: index % 2 === 0 ? 'rgba(255,255,255,0.01)' : 'transparent',
                transition: 'var(--transition)'
              }}>
                {/* Product Name */}
                <td style={{ padding: '20px' }}>
                  <span style={{
                    fontSize: '0.7rem',
                    color: prod.badgeColor,
                    border: `1px solid ${prod.badgeColor}44`,
                    background: `${prod.badgeColor}11`,
                    padding: '2px 8px',
                    borderRadius: '50px',
                    fontWeight: '700',
                    display: 'inline-block',
                    marginBottom: '6px',
                    textTransform: 'uppercase'
                  }}>
                    {prod.category}
                  </span>
                  <h4 style={{ fontSize: '1.1rem', color: '#fff' }}>{prod.name}</h4>
                </td>

                {/* Power */}
                <td style={{ padding: '20px', fontWeight: '600' }}>{prod.power}</td>

                {/* Orbit */}
                <td style={{ padding: '20px', color: 'var(--text-muted)' }}>{prod.orbit}</td>

                {/* Rating */}
                <td style={{ padding: '20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Star size={16} fill="var(--accent-gold)" color="var(--accent-gold)" />
                    <span style={{ fontWeight: '700' }}>{prod.rating}</span>
                  </div>
                </td>

                {/* Price */}
                <td style={{ padding: '20px', color: 'var(--accent-gold)', fontWeight: '700' }}>{prod.price}</td>

                {/* Key Features */}
                <td style={{ padding: '20px' }}>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    {prod.features.map((feat, fIdx) => (
                      <li key={fIdx} style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <CheckCircle size={12} color="var(--secondary)" /> {feat}
                      </li>
                    ))}
                  </ul>
                </td>

                {/* Amazon Button */}
                <td style={{ padding: '20px', textAlign: 'right' }}>
                  <button
                    className="glow-button"
                    style={{
                      padding: '8px 16px',
                      fontSize: '0.8rem',
                      borderRadius: '6px',
                      whiteSpace: 'nowrap'
                    }}
                  >
                    Ver Detalles
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
