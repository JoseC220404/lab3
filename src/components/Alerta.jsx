
const iconos = {
  exito: '✅',
  advertencia: '⚠️',
  error: '❌',
  info: 'ℹ️'
};

const estilosPorTipo = {
  exito: { backgroundColor: '#d4edda', borderColor: '#28a745', color: '#155724' },
  advertencia: { backgroundColor: '#fff3cd', borderColor: '#ffc107', color: '#856404' },
  error: { backgroundColor: '#f8d7da', borderColor: '#dc3545', color: '#721c24' },
  info: { backgroundColor: '#d1ecf1', borderColor: '#17a2b8', color: '#0c5460' }
};

function Alerta({ tipo = 'info', titulo, children }) {
  const estilo = estilosPorTipo[tipo];
  return (
    <div
      style={{
        ...estilo,
        borderLeft: `4px solid ${estilo.borderColor}`,
        padding: '12px 16px',
        margin: '12px 0',
        borderRadius: '8px',
        fontFamily: 'system-ui, sans-serif',
        boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 'bold' }}>
        <span>{iconos[tipo]}</span>
        {titulo && <span>{titulo}</span>}
      </div>
      {children && <div style={{ marginTop: '8px', fontSize: '0.95rem' }}>{children}</div>}
    </div>
  );
}

export default Alerta;