import { useState } from 'react';
import Acordeon from './components/Acordeon';
import Alerta from './components/Alerta';
import BotonAccion from './components/BotonAccion';
import Contador from './components/Contador';
import FormularioEvento from './components/FormularioEvento';
import ListaContactos from './components/ListaContactos';
import Modal from './components/Modal';

function App() {
  const [modalAbierto, setModalAbierto] = useState(false);

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '20px' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '32px', color: '#1e2a3a' }}>
        📘 Laboratorio React: Props, Estado y Composición
      </h1>

      {/* EJERCICIO 1 */}
      <Acordeon titulo="📦 Ejercicio 1 - Alertas y Acordeón" inicialAbierto={true}>
        <h3>Alertas reutilizables</h3>
        <Alerta tipo="exito" titulo="Éxito">Operación completada correctamente.</Alerta>
        <Alerta tipo="advertencia" titulo="Cuidado">Esto es una advertencia.</Alerta>
        <Alerta tipo="error" titulo="Error">Algo salió mal.</Alerta>
        <Alerta tipo="info" titulo="Información">Mensaje informativo.</Alerta>
      </Acordeon>

      {/* EJERCICIO 2 */}
      <Acordeon titulo="🎛️ Ejercicio 2 - Modal, Botón y Contador">
        <h3>Modal con BotonAccion</h3>
        <BotonAccion texto="Abrir Modal" variante="primario" onClick={() => setModalAbierto(true)} />
        <Modal titulo="Ventana modal" abierto={modalAbierto}>
          <p>Este es el contenido del modal. Puedes cerrarlo con el botón de abajo.</p>
          <BotonAccion texto="Cerrar" variante="secundario" onClick={() => setModalAbierto(false)} />
        </Modal>
        <hr style={{ margin: '24px 0' }} />
        <h3>Contador interactivo</h3>
        <Contador />
      </Acordeon>

      {/* EJERCICIO 3 */}
      <Acordeon titulo="📇 Ejercicio 3 - Lista de Contactos">
        <ListaContactos />
      </Acordeon>

      {/* EJERCICIO 4 */}
      <Acordeon titulo="📅 Ejercicio 4 - Formulario de Evento">
        <FormularioEvento />
      </Acordeon>
    </div>
  );
}

export default App;