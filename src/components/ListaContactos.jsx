import { useState } from 'react';
import Alerta from './Alerta';
import BotonAccion from './BotonAccion';
import Modal from './Modal';

const datosIniciales = [
  { id: 1, nombre: 'Ana García', telefono: '123-456-789', favorito: true },
  { id: 2, nombre: 'Carlos Ruiz', telefono: '987-654-321', favorito: false },
  { id: 3, nombre: 'María López', telefono: '555-123-456', favorito: true },
  { id: 4, nombre: 'Juan Pérez', telefono: '555-987-654', favorito: false },
  { id: 5, nombre: 'Laura Martínez', telefono: '111-222-333', favorito: true }
];

function ListaContactos() {
  const [contactos, setContactos] = useState(datosIniciales);
  const [busqueda, setBusqueda] = useState('');
  const [soloFavoritos, setSoloFavoritos] = useState(false);
  const [contactoAEliminar, setContactoAEliminar] = useState(null);

  const contactosFiltrados = contactos.filter(contacto => {
    if (soloFavoritos && !contacto.favorito) return false;
    if (busqueda.trim() === '') return true;
    const term = busqueda.toLowerCase();
    return contacto.nombre.toLowerCase().includes(term) || contacto.telefono.includes(term);
  });

  const totalFavoritos = contactos.filter(c => c.favorito).length;

  const toggleFavorito = (id) => {
    setContactos(prev =>
      prev.map(c => c.id === id ? { ...c, favorito: !c.favorito } : c)
    );
  };

  const handleEliminar = () => {
    setContactos(prev => prev.filter(c => c.id !== contactoAEliminar.id));
    setContactoAEliminar(null);
  };

  return (
    <div>
      <div style={{ display: 'flex', gap: '12px', marginBottom: '20px', flexWrap: 'wrap' }}>
        <input
          type="text"
          placeholder="🔍 Buscar por nombre o teléfono..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          style={{
            flex: 1,
            padding: '10px',
            borderRadius: '8px',
            border: '1px solid #ccc',
            fontSize: '1rem'
          }}
        />
        <BotonAccion
          texto={soloFavoritos ? '⭐ Mostrar todos' : '☆ Solo favoritos'}
          variante="secundario"
          onClick={() => setSoloFavoritos(!soloFavoritos)}
        />
      </div>

      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        backgroundColor: '#f1f3f5',
        padding: '10px',
        borderRadius: '8px',
        marginBottom: '16px'
      }}>
        <span>❤️ Favoritos: {totalFavoritos} / {contactos.length}</span>
        <span>📋 Mostrando: {contactosFiltrados.length} contactos</span>
      </div>

      {contactosFiltrados.length === 0 && (
        <Alerta tipo="info">No se encontraron contactos</Alerta>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {contactosFiltrados.map(contacto => (
          <div key={contacto.id} style={{
            border: '1px solid #e9ecef',
            borderRadius: '12px',
            padding: '12px 16px',
            backgroundColor: '#fff',
            transition: 'box-shadow 0.2s',
            boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
              <div>
                <strong style={{ fontSize: '1.1rem' }}>{contacto.nombre}</strong>
                <span style={{ color: '#6c757d', marginLeft: '12px' }}>{contacto.telefono}</span>
              </div>
              <div>
                <button
                  onClick={() => toggleFavorito(contacto.id)}
                  style={{
                    background: 'none',
                    border: 'none',
                    fontSize: '1.8rem',
                    cursor: 'pointer',
                    marginRight: '12px',
                    color: contacto.favorito ? '#f1c40f' : '#adb5bd'
                  }}
                >
                  {contacto.favorito ? '★' : '☆'}
                </button>
                <BotonAccion texto="Eliminar" variante="peligro" onClick={() => setContactoAEliminar(contacto)} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <Modal titulo="Confirmar eliminación" abierto={!!contactoAEliminar}>
        <p style={{ fontSize: '1rem', marginBottom: '20px' }}>
          ¿Estás seguro de eliminar a <strong>{contactoAEliminar?.nombre}</strong>?
        </p>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
          <BotonAccion texto="Cancelar" variante="secundario" onClick={() => setContactoAEliminar(null)} />
          <BotonAccion texto="Eliminar" variante="peligro" onClick={handleEliminar} />
        </div>
      </Modal>
    </div>
  );
}

export default ListaContactos;