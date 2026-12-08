import React from 'react';
import { ArrowRight, Clock, User } from 'lucide-react';

export default function BlogCard({ post, onReadMore }) {
  return (
    <article className="glass-panel" style={{
      display: 'flex',
      flexDirection: 'column',
      borderRadius: '16px',
      overflow: 'hidden',
      height: '100%',
      cursor: 'pointer'
    }} onClick={onReadMore}>
      {/* Visual Header / Emoji Representation */}
      <div style={{
        height: '180px',
        background: `linear-gradient(135deg, ${post.gradientStart || '#ff6b00'}22 0%, ${post.gradientEnd || '#ffc000'}11 100%)`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
        position: 'relative'
      }}>
        <span style={{ fontSize: '4.5rem' }}>{post.emoji}</span>
        <span style={{
          position: 'absolute',
          bottom: '12px',
          left: '12px',
          background: 'rgba(0,0,0,0.6)',
          padding: '4px 10px',
          borderRadius: '50px',
          fontSize: '0.75rem',
          fontWeight: '700',
          color: 'var(--secondary)',
          border: '1px solid rgba(0, 240, 255, 0.2)'
        }}>
          {post.category}
        </span>
      </div>

      <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
        <div style={{ display: 'flex', gap: '16px', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '12px' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Clock size={12} /> {post.readTime}
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <User size={12} /> {post.author}
          </span>
        </div>

        <h3 style={{ fontSize: '1.25rem', marginBottom: '10px', lineHeight: '1.4', color: '#fff' }}>
          {post.title}
        </h3>
        
        <p style={{
          color: 'var(--text-muted)',
          fontSize: '0.9rem',
          lineHeight: '1.5',
          marginBottom: '20px',
          display: '-webkit-box',
          WebkitLineClamp: 3,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden'
        }}>
          {post.excerpt}
        </p>

        <button style={{
          marginTop: 'auto',
          background: 'none',
          border: 'none',
          color: 'var(--primary)',
          fontFamily: 'var(--font-title)',
          fontWeight: '700',
          fontSize: '0.85rem',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          cursor: 'pointer',
          padding: 0,
          textAlign: 'left',
          width: 'fit-content'
        }}>
          Leer Artículo Completo <ArrowRight size={14} />
        </button>
      </div>
    </article>
  );
}
