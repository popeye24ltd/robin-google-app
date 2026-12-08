import React from 'react';
import { Sparkles, Car } from 'lucide-react';

export default function Navigation({ activeTab, setActiveTab }) {
  return (
    <header className="glass-panel" style={{
      position: 'sticky',
      top: '20px',
      zIndex: 100,
      margin: '20px auto 40px auto',
      maxWidth: '1200px',
      width: 'calc(100% - 40px)',
      padding: '16px 24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'between',
      border: '1px solid rgba(255, 255, 255, 0.08)',
      background: 'rgba(10, 13, 22, 0.7)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }} onClick={() => setActiveTab('home')}>
        <div style={{
          background: 'linear-gradient(135deg, var(--primary) 0%, #ffc000 100%)',
          padding: '8px',
          borderRadius: '10px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 0 15px var(--primary-glow)',
        }}>
          <Car size={24} color="#fff" />
        </div>
        <div>
          <span style={{
            fontFamily: 'var(--font-title)',
            fontWeight: '800',
            fontSize: '1.3rem',
            letterSpacing: '0.05em',
            display: 'flex',
            alignItems: 'center',
            gap: '5px'
          }}>
            DETAILER<span className="text-gradient-cyan">PRO</span>
            <Sparkles size={16} className="text-gradient-orange animate-glow" style={{ color: 'var(--primary)' }} />
          </span>
          <p style={{ fontSize: '0.65rem', textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '0.1em' }}>
            Guía Profesional de Pulitura & Cuidado
          </p>
        </div>
      </div>

      <nav style={{ display: 'flex', gap: '20px', marginLeft: 'auto' }}>
        <button 
          onClick={() => setActiveTab('home')}
          style={{
            background: 'none',
            border: 'none',
            color: activeTab === 'home' ? 'var(--primary)' : 'var(--text-main)',
            fontFamily: 'var(--font-title)',
            fontWeight: '600',
            fontSize: '0.9rem',
            cursor: 'pointer',
            padding: '8px 16px',
            borderRadius: '6px',
            backgroundColor: activeTab === 'home' ? 'rgba(255, 107, 0, 0.1)' : 'transparent',
            transition: 'var(--transition)'
          }}
        >
          Inicio
        </button>
        <button 
          onClick={() => setActiveTab('selector')}
          style={{
            background: 'none',
            border: 'none',
            color: activeTab === 'selector' ? 'var(--secondary)' : 'var(--text-main)',
            fontFamily: 'var(--font-title)',
            fontWeight: '600',
            fontSize: '0.9rem',
            cursor: 'pointer',
            padding: '8px 16px',
            borderRadius: '6px',
            backgroundColor: activeTab === 'selector' ? 'rgba(0, 240, 255, 0.1)' : 'transparent',
            transition: 'var(--transition)'
          }}
        >
          Recomendador de Pulido
        </button>
        <button 
          onClick={() => setActiveTab('products')}
          style={{
            background: 'none',
            border: 'none',
            color: activeTab === 'products' ? 'var(--primary)' : 'var(--text-main)',
            fontFamily: 'var(--font-title)',
            fontWeight: '600',
            fontSize: '0.9rem',
            cursor: 'pointer',
            padding: '8px 16px',
            borderRadius: '6px',
            backgroundColor: activeTab === 'products' ? 'rgba(255, 107, 0, 0.1)' : 'transparent',
            transition: 'var(--transition)'
          }}
        >
          Equipos Recomendados
        </button>
      </nav>
    </header>
  );
}
