import React from 'react';
import { ArrowLeft, Clock, User, ShoppingCart, CheckCircle, ChevronRight } from 'lucide-react';

export default function BlogContent({ post, onBack }) {
  return (
    <article className="glass-panel" style={{
      padding: '40px',
      margin: '0 auto 50px auto',
      maxWidth: '850px',
      width: 'calc(100% - 40px)',
    }}>
      {/* Back Button */}
      <button 
        onClick={onBack}
        style={{
          background: 'rgba(255,255,255,0.05)',
          border: '1px solid rgba(255,255,255,0.1)',
          color: 'var(--text-main)',
          padding: '8px 16px',
          borderRadius: '8px',
          cursor: 'pointer',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          fontSize: '0.85rem',
          fontWeight: '600',
          marginBottom: '30px',
          transition: 'var(--transition)'
        }}
      >
        <ArrowLeft size={16} /> Volver al Inicio
      </button>

      {/* Post Metadata Header */}
      <div style={{ marginBottom: '25px' }}>
        <span style={{
          background: 'rgba(0, 240, 255, 0.1)',
          color: 'var(--secondary)',
          border: '1px solid rgba(0, 240, 255, 0.2)',
          padding: '4px 12px',
          borderRadius: '50px',
          fontSize: '0.8rem',
          fontWeight: '700',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          display: 'inline-block',
          marginBottom: '15px'
        }}>
          {post.category}
        </span>

        <h1 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', color: '#fff', lineHeight: '1.2', marginBottom: '15px' }}>
          {post.title}
        </h1>

        <div style={{ display: 'flex', gap: '20px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <User size={14} /> Por {post.author}
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Clock size={14} /> Tiempo de lectura: {post.readTime}
          </span>
        </div>
      </div>

      <hr style={{ border: 'none', borderTop: '1px solid rgba(255,255,255,0.08)', margin: '30px 0' }} />

      {/* Article Body */}
      <div style={{
        lineHeight: '1.7',
        fontSize: '1.05rem',
        color: '#e2e8f0',
      }}>
        {post.content.map((block, index) => {
          if (block.type === 'paragraph') {
            return <p key={index} style={{ marginBottom: '20px' }}>{block.text}</p>;
          }
          if (block.type === 'heading') {
            return <h2 key={index} style={{ fontSize: '1.5rem', color: '#fff', marginTop: '35px', marginBottom: '15px' }}>{block.text}</h2>;
          }
          if (block.type === 'subheading') {
            return <h3 key={index} style={{ fontSize: '1.25rem', color: 'var(--secondary)', marginTop: '25px', marginBottom: '12px' }}>{block.text}</h3>;
          }
          if (block.type === 'list') {
            return (
              <ul key={index} style={{ listStyle: 'none', paddingLeft: '10px', marginBottom: '20px' }}>
                {block.items.map((item, itemIdx) => (
                  <li key={itemIdx} style={{ marginBottom: '8px', display: 'flex', gap: '8px', alignItems: 'start' }}>
                    <ChevronRight size={18} color="var(--primary)" style={{ flexShrink: 0, marginTop: '3px' }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            );
          }
          if (block.type === 'amazon-card') {
            return (
              <div key={index} style={{
                background: 'rgba(255, 107, 0, 0.04)',
                border: '1px dashed rgba(255, 107, 0, 0.25)',
                borderRadius: '12px',
                padding: '24px',
                margin: '35px 0',
                display: 'flex',
                flexWrap: 'wrap',
                gap: '20px',
                alignItems: 'center'
              }}>
                <div style={{
                  fontSize: '2.5rem',
                  background: 'rgba(255,255,255,0.05)',
                  width: '70px',
                  height: '70px',
                  borderRadius: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  {block.productEmoji || '📦'}
                </div>
                <div style={{ flex: 1, minWidth: '220px' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--primary)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    PRODUCTO DESTACADO
                  </span>
                  <h4 style={{ fontSize: '1.1rem', color: '#fff', margin: '4px 0' }}>{block.productName}</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{block.productDesc}</p>
                </div>
                <button 
                  className="glow-button"
                  style={{ fontSize: '0.85rem', padding: '10px 20px', whiteSpace: 'nowrap' }}
                >
                  Detalles Técnicos
                </button>
              </div>
            );
          }
          return null;
        })}
      </div>
    </article>
  );
}
