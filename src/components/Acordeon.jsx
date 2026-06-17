import { useState } from 'react';

function Acordeon({ titulo, children, inicialAbierto = false }) {
  const [expandido, setExpandido] = useState(inicialAbierto);

  return (
    <div style={{
      marginBottom: '24px',
      border: '1px solid #e0e0e0',
      borderRadius: '12px',
      overflow: 'hidden',
      boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
    }}>
      <button
        onClick={() => setExpandido(!expandido)}
        style={{
          width: '100%',
          textAlign: 'left',
          padding: '14px 20px',
          backgroundColor: '#f8f9fa',
          border: 'none',
          cursor: 'pointer',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '1.1rem',
          fontWeight: '600',
          fontFamily: 'inherit',
          transition: 'background-color 0.2s'
        }}
        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#e9ecef'}
        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#f8f9fa'}
      >
        <span>{titulo}</span>
        <span style={{ fontSize: '1.2rem' }}>{expandido ? '▼' : '►'}</span>
      </button>
      {expandido && (
        <div style={{ padding: '20px', backgroundColor: 'white' }}>
          {children}
        </div>
      )}
    </div>
  );
}

export default Acordeon;