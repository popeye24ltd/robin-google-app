import React, { useState } from 'react';
import { Layers, HelpCircle, ShieldAlert, Award, ShoppingCart, Sparkles } from 'lucide-react';

export default function PolishingSelector() {
  const [paintCondition, setPaintCondition] = useState('moderado');

  const conditions = {
    leve: {
      title: 'Defectos Leves & Hologramas',
      description: 'Pintura ligeramente opaca con marcas de lavado muy finas (swirl marks) o hologramas causados por malos lavados. La laca está sana.',
      pad: 'Esponja de Acabado Negra/Azul (Finishing Foam Pad)',
      compound: 'Meguiar\'s Mirror Glaze M205 o Ultimate Polish',
      speed: 'Velocidad 3 - 4 en Pulidora de Doble Acción',
      amazonLink: 'https://amzn.to/3EXAMPLE_M205', // Placeholders
      imageUrl: 'https://m.media-amazon.com/images/I/71R2H+s3w0L._AC_SL1500_.jpg', // Meguiar's Finishing
      tip: 'Usa una presión muy ligera. El objetivo aquí es limpiar la laca y maximizar el reflejo.',
      glowColor: 'var(--secondary)'
    },
    moderado: {
      title: 'Rayas Moderadas & Marcas de Remolino',
      description: 'Marcas de agua secas, remolinos visibles bajo la luz solar directa y rayas superficiales que no traspasan la pintura. Es el estado más común.',
      pad: 'Esponja de Pulido Naranja/Verde (Medium Polishing Pad)',
      compound: 'Meguiar\'s Ultimate Compound o 3D One Hybrid',
      speed: 'Velocidad 4 - 5 en Pulidora de Doble Acción',
      amazonLink: 'https://amzn.to/3EXAMPLE_UC',
      imageUrl: 'https://m.media-amazon.com/images/I/71F7gYt0HRL._AC_SL1500_.jpg', // Ultimate Compound
      tip: 'Trabaja en secciones de 40x40 cm. Haz movimientos superpuestos en cruz (cross-hatch pattern).',
      glowColor: 'var(--primary)'
    },
    severo: {
      title: 'Rayas Profundas & Oxidación Grave',
      description: 'Pintura quemada por el sol, marcas profundas y falta total de brillo. Requiere un proceso de dos pasos (corte pesado seguido de acabado).',
      pad: 'Disco de Microfibra o Esponja Amarilla de Corte Pesado (Cutting Pad)',
      compound: 'Meguiar\'s Mirror Glaze M105 o Koch Chemie H9.02',
      speed: 'Velocidad 5 - 5.5 en Pulidora de Doble Acción',
      amazonLink: 'https://amzn.to/3EXAMPLE_M105',
      imageUrl: 'https://m.media-amazon.com/images/I/61kOqM6b8PL._AC_SL1500_.jpg', // M105
      tip: 'ATENCIÓN: Monitorea la temperatura de la chapa. No presiones demasiado para no traspasar la laca.',
      glowColor: '#ef4444'
    }
  };

  const current = conditions[paintCondition];

  return (
    <div className="glass-panel" style={{
      padding: '40px',
      margin: '0 auto 50px auto',
      maxWidth: '1200px',
      width: 'calc(100% - 40px)',
    }}>
      <div style={{ textAlign: 'center', marginBottom: '35px' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '10px' }} className="text-gradient">
          Selector Inteligente de <span className="text-gradient-cyan">Pulido</span>
        </h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '1rem', maxWidth: '600px', margin: '0 auto' }}>
          Identifica el daño de la pintura de tu carro y te recomendaremos el compuesto, la almohadilla (pad) y la técnica exacta en Amazon.
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '20px',
        marginBottom: '40px'
      }}>
        {Object.keys(conditions).map((key) => (
          <div 
            key={key}
            onClick={() => setPaintCondition(key)}
            style={{
              padding: '24px',
              borderRadius: '12px',
              cursor: 'pointer',
              background: paintCondition === key ? 'rgba(30, 41, 59, 0.9)' : 'rgba(20, 26, 46, 0.4)',
              border: paintCondition === key 
                ? `2px solid ${conditions[key].glowColor}` 
                : '2px solid rgba(255, 255, 255, 0.05)',
              boxShadow: paintCondition === key 
                ? `0 0 20px ${conditions[key].glowColor}22` 
                : 'none',
              transition: 'var(--transition)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
              <div style={{
                width: '12px',
                height: '12px',
                borderRadius: '50%',
                backgroundColor: conditions[key].glowColor
              }} />
              <h3 style={{ fontSize: '1.1rem', textTransform: 'capitalize' }}>{key}</h3>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
              {conditions[key].title}
            </p>
          </div>
        ))}
      </div>

      {/* Result Display Box */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '30px',
        background: 'rgba(5, 7, 12, 0.5)',
        border: '1px solid rgba(255,255,255,0.06)',
        borderRadius: '12px',
        padding: '30px',
      }}>
        {/* Left column info */}
        <div style={{ flex: '2', minWidth: '300px' }}>
          <span style={{
            fontSize: '0.8rem',
            color: current.glowColor,
            fontWeight: '800',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            marginBottom: '10px'
          }}>
            <ShieldAlert size={14} /> Recomendación del Experto
          </span>
          <h3 style={{ fontSize: '1.6rem', marginBottom: '15px', color: '#fff' }}>{current.title}</h3>
          <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', marginBottom: '25px', lineHeight: '1.6' }}>
            {current.description}
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '25px' }}>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'start' }}>
              <div style={{ background: 'rgba(255,255,255,0.05)', padding: '6px', borderRadius: '6px', color: 'var(--primary)' }}>
                <Layers size={18} />
              </div>
              <div>
                <h4 style={{ fontSize: '0.9rem', color: '#fff', marginBottom: '2px' }}>Esponja Recomendada:</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{current.pad}</p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', alignItems: 'start' }}>
              <div style={{ background: 'rgba(255,255,255,0.05)', padding: '6px', borderRadius: '6px', color: 'var(--secondary)' }}>
                <Sparkles size={18} />
              </div>
              <div>
                <h4 style={{ fontSize: '0.9rem', color: '#fff', marginBottom: '2px' }}>Compuesto Recomendado:</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{current.compound}</p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', alignItems: 'start' }}>
              <div style={{ background: 'rgba(255,255,255,0.05)', padding: '6px', borderRadius: '6px', color: '#22c55e' }}>
                <HelpCircle size={18} />
              </div>
              <div>
                <h4 style={{ fontSize: '0.9rem', color: '#fff', marginBottom: '2px' }}>Ajuste de Velocidad:</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{current.speed}</p>
              </div>
            </div>
          </div>

          <div style={{
            background: 'rgba(255, 107, 0, 0.05)',
            borderLeft: `3px solid ${current.glowColor}`,
            padding: '12px 16px',
            borderRadius: '0 8px 8px 0',
            fontSize: '0.85rem',
            lineHeight: '1.5',
            color: 'var(--text-muted)'
          }}>
            <strong>Tip Pro:</strong> {current.tip}
          </div>
        </div>

        {/* Right column: Amazon Call to Action Product */}
        <div style={{
          flex: '1',
          minWidth: '250px',
          background: 'rgba(255, 255, 255, 0.02)',
          border: '1px solid rgba(255, 255, 255, 0.05)',
          borderRadius: '12px',
          padding: '20px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center'
        }}>
          <h4 style={{ fontSize: '0.9rem', textTransform: 'uppercase', color: 'var(--primary)', letterSpacing: '0.05em', marginBottom: '15px' }}>
            Producto Recomendado
          </h4>
          <div style={{
            width: '120px',
            height: '120px',
            background: 'white',
            borderRadius: '8px',
            padding: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '15px'
          }}>
            <span style={{ fontSize: '2.5rem' }}>🧪</span>
          </div>
          <h3 style={{ fontSize: '1rem', marginBottom: '5px', color: '#fff' }}>{current.compound.split(' o ')[0]}</h3>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '15px' }}>El preferido de los detailers</p>
          <button 
            className="glow-button"
            style={{ width: '100%', justifyContent: 'center', fontSize: '0.85rem', padding: '10px 15px' }}
          >
            Ficha Técnica
          </button>
        </div>
      </div>
    </div>
  );
}
