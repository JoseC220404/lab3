
function Modal({ titulo, abierto, children }) {
  if (!abierto) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      backgroundColor: 'rgba(0,0,0,0.6)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1000,
      backdropFilter: 'blur(2px)'
    }}>
      <div style={{
        backgroundColor: 'white',
        borderRadius: '16px',
        width: '450px',
        maxWidth: '90%',
        padding: '24px',
        boxShadow: '0 20px 35px rgba(0,0,0,0.2)',
        animation: 'fadeIn 0.2s ease'
      }}>
        <h3 style={{ marginTop: 0, marginBottom: '16px', fontSize: '1.5rem' }}>{titulo}</h3>
        <div>{children}</div>
      </div>
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
}

export default Modal;