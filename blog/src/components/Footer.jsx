import React from 'react';
import { ShieldAlert, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="glass-panel" style={{
      margin: '60px auto 40px auto',
      maxWidth: '1200px',
      width: 'calc(100% - 40px)',
      padding: '40px 30px',
      background: 'rgba(5, 7, 12, 0.8)',
    }}>
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        gap: '30px',
        marginBottom: '30px'
      }}>
        <div style={{ maxWidth: '400px' }}>
          <h3 style={{ fontSize: '1.2rem', marginBottom: '10px', color: '#fff' }}>
            Detailer<span className="text-gradient-cyan">Pro</span>
          </h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
            Tu recurso definitivo en español para aprender las mejores técnicas de corrección de pintura, 
            pulitura de carros, encerado, sellado y detallado automotriz profesional.
          </p>
        </div>
        
        <div>
          <h4 style={{ fontSize: '0.95rem', color: '#fff', marginBottom: '12px' }}>Legal</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            <li>Políticas de Privacidad</li>
            <li>Términos de Servicio</li>
            <li>Contacto</li>
          </ul>
        </div>
        
        <div>
          <h4 style={{ fontSize: '0.95rem', color: '#fff', marginBottom: '12px' }}>Suscripción</h4>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '12px', maxWidth: '250px' }}>
            Únete a nuestra newsletter para recibir tips semanales de pulido y guías exclusivas.
          </p>
          <div style={{ display: 'flex', gap: '8px' }}>
            <input 
              type="email" 
              placeholder="Tu correo electrónico" 
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                padding: '8px 12px',
                borderRadius: '6px',
                color: '#fff',
                fontFamily: 'var(--font-body)',
                fontSize: '0.85rem',
                outline: 'none',
                width: '100%'
              }}
            />
            <button className="glow-button" style={{ padding: '8px 16px', fontSize: '0.85rem', borderRadius: '6px' }}>
              <Mail size={14} />
            </button>
          </div>
        </div>
      </div>

      <hr style={{ border: 'none', borderTop: '1px solid rgba(255,255,255,0.08)', margin: '25px 0' }} />



      <div style={{ textAlign: 'center', marginTop: '25px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
        © {new Date().getFullYear()} DetailerPro. Todos los derechos reservados.
      </div>
    </footer>
  );
}
