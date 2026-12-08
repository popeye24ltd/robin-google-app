import React from 'react';
import { Sparkles, ArrowRight, Play, Award } from 'lucide-react';

export default function HeroSection({ setActiveTab }) {
  return (
    <section className="glass-panel" style={{
      padding: '60px 40px',
      margin: '0 auto 50px auto',
      maxWidth: '1200px',
      width: 'calc(100% - 40px)',
      position: 'relative',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      textAlign: 'center',
    }}>
      {/* Background glow effects */}
      <div style={{
        position: 'absolute',
        top: '-10%',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '600px',
        height: '250px',
        background: 'radial-gradient(ellipse at center, rgba(255, 107, 0, 0.12) 0%, transparent 70%)',
        pointerEvents: 'none',
        zIndex: 0
      }} />

      <div style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        padding: '6px 14px',
        borderRadius: '50px',
        background: 'rgba(255, 107, 0, 0.1)',
        border: '1px solid rgba(255, 107, 0, 0.2)',
        color: 'var(--primary)',
        fontFamily: 'var(--font-title)',
        fontSize: '0.8rem',
        fontWeight: '700',
        textTransform: 'uppercase',
        letterSpacing: '0.1em',
        marginBottom: '24px',
        position: 'relative',
        zIndex: 1
      }}>
        <Award size={14} /> Guía Definitiva de Detallado Automotriz 2026
      </div>

      <h1 className="text-gradient" style={{
        fontSize: 'clamp(2.2rem, 5vw, 4rem)',
        lineHeight: '1.1',
        marginBottom: '20px',
        maxWidth: '900px',
        position: 'relative',
        zIndex: 1
      }}>
        El Arte del Brillo Perfecto & <br />
        <span className="text-gradient-orange">Corrección de Pintura</span>
      </h1>

      <p style={{
        color: 'var(--text-muted)',
        fontSize: '1.2rem',
        maxWidth: '700px',
        marginBottom: '35px',
        lineHeight: '1.6',
        position: 'relative',
        zIndex: 1
      }}>
        Aprende a eliminar rayones, hologramas y remolinos en la pintura de tu carro como un profesional. 
        Encuentra las mejores herramientas y pulidoras recomendadas en Amazon.
      </p>

      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center', position: 'relative', zIndex: 1 }}>
        <button 
          className="glow-button" 
          onClick={() => setActiveTab('selector')}
        >
          Probar Selector de Pulido
          <ArrowRight size={18} />
        </button>
        <button 
          className="glow-button-secondary"
          onClick={() => setActiveTab('products')}
        >
          Ver Pulidoras Recomendadas
        </button>
      </div>

      {/* Simulated Premium Car Paint Section (interactive feel) */}
      <div style={{
        marginTop: '50px',
        width: '100%',
        maxWidth: '850px',
        height: '240px',
        borderRadius: '12px',
        background: 'linear-gradient(180deg, #182035 0%, #0d1222 100%)',
        border: '1px solid rgba(255, 255, 255, 0.05)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-around',
        padding: '20px',
        position: 'relative',
        zIndex: 1
      }}>
        <div style={{ textAlign: 'left', maxWidth: '300px' }}>
          <h3 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>Efecto Espejo Profesional</h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
            Un detallado correcto no solo embellece tu auto, sino que protege la laca de los dañinos rayos UV y agentes contaminantes del ambiente.
          </p>
        </div>
        <div style={{
          width: '280px',
          height: '160px',
          borderRadius: '8px',
          background: 'linear-gradient(135deg, #111 0%, #333 100%)',
          position: 'relative',
          overflow: 'hidden',
          border: '1px solid rgba(255,255,255,0.1)'
        }}>
          {/* Half Swirls / Half Mirror paint */}
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '50%',
            height: '100%',
            background: 'radial-gradient(circle at 70% 50%, rgba(255,255,255,0.2) 0%, transparent 60%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRight: '2px dashed var(--primary)'
          }}>
            <span style={{
              fontSize: '0.75rem',
              color: '#ffa07a',
              background: 'rgba(0,0,0,0.6)',
              padding: '4px 8px',
              borderRadius: '4px',
              fontWeight: '700'
            }}>Con Rayones / Opaco</span>
          </div>
          <div style={{
            position: 'absolute',
            top: 0,
            right: 0,
            width: '50%',
            height: '100%',
            background: 'linear-gradient(90deg, transparent 0%, rgba(0, 240, 255, 0.1) 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <span style={{
              fontSize: '0.75rem',
              color: 'var(--secondary)',
              background: 'rgba(0,0,0,0.6)',
              padding: '4px 8px',
              borderRadius: '4px',
              fontWeight: '700'
            }}>✨ Brillo Espejo</span>
          </div>
        </div>
      </div>
    </section>
  );
}
