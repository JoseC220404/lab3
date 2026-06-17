import { useState } from 'react';
import Alerta from './Alerta';
import BotonAccion from './BotonAccion';

function Contador() {
  const [cuenta, setCuenta] = useState(0);

  return (
    <div style={{ padding: '8px 0' }}>
      <div style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '16px' }}>
        Valor: {cuenta}
      </div>
      <div>
        <BotonAccion texto="-1" variante="secundario" onClick={() => setCuenta(prev => prev - 1)} disabled={cuenta === 0} />
        <BotonAccion texto="+1" variante="primario" onClick={() => setCuenta(prev => prev + 1)} />
        <BotonAccion texto="+5" variante="primario" onClick={() => setCuenta(prev => prev + 5)} />
        <BotonAccion texto="Reiniciar" variante="peligro" onClick={() => setCuenta(0)} />
      </div>
      {cuenta === 0 && <Alerta tipo="info" titulo="Info">El contador está en cero</Alerta>}
      {cuenta > 10 && <Alerta tipo="advertencia" titulo="Advertencia">¡Valor alto!</Alerta>}
    </div>
  );
}

export default Contador;