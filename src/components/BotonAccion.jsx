function BotonAccion({ texto, variante = 'primario', disabled = false, onClick, type = 'button' }) {
  const colores = {
    primario: { bg: '#007bff', hover: '#0056b3', color: 'white' },
    secundario: { bg: '#6c757d', hover: '#5a6268', color: 'white' },
    peligro: { bg: '#dc3545', hover: '#c82333', color: 'white' }
  };

  const estilo = {
    padding: '8px 16px',
    borderRadius: '6px',
    border: 'none',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.6 : 1,
    fontSize: '0.9rem',
    fontWeight: '500',
    margin: '4px',
    transition: 'all 0.2s',
    backgroundColor: colores[variante].bg,
    color: colores[variante].color
  };

  const handleMouseEnter = (e) => {
    if (!disabled) e.currentTarget.style.backgroundColor = colores[variante].hover;
  };
  const handleMouseLeave = (e) => {
    if (!disabled) e.currentTarget.style.backgroundColor = colores[variante].bg;
  };

  return (
    <button
      type={type}
      style={estilo}
      disabled={disabled}
      onClick={onClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {texto}
    </button>
  );
}

export default BotonAccion;