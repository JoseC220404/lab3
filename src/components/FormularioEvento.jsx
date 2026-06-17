import { useState } from 'react';
import Alerta from './Alerta';
import BotonAccion from './BotonAccion';

function FormularioEvento() {
  const [form, setForm] = useState({
    titulo: '',
    fecha: '',
    categoria: '',
    descripcion: '',
    esPublico: false
  });
  const [errores, setErrores] = useState({});
  const [mensajeExito, setMensajeExito] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    if (errores[name]) {
      setErrores(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const validar = () => {
    const nuevos = {};
    if (form.titulo.trim().length < 5) nuevos.titulo = 'Mínimo 5 caracteres';
    if (!form.fecha) nuevos.fecha = 'Requerido';
    else if (new Date(form.fecha) < new Date().setHours(0,0,0,0)) nuevos.fecha = 'No puede ser fecha pasada';
    if (!form.categoria) nuevos.categoria = 'Selecciona una categoría';
    if (form.descripcion.trim().length < 20) nuevos.descripcion = 'Mínimo 20 caracteres';
    setErrores(nuevos);
    return Object.keys(nuevos).length === 0;
  };

  const isFormularioValido = () => {
    return form.titulo.trim().length >= 5 &&
           form.fecha !== '' &&
           form.categoria !== '' &&
           form.descripcion.trim().length >= 20;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validar()) {
      const resumen = `✅ "${form.titulo}" - ${form.fecha} (${form.categoria}) - Público: ${form.esPublico ? 'Sí' : 'No'}.\n📝 ${form.descripcion}`;
      setMensajeExito(resumen);
      setForm({ titulo: '', fecha: '', categoria: '', descripcion: '', esPublico: false });
      setErrores({});
      setTimeout(() => setMensajeExito(null), 4000);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div>
        <label style={{ fontWeight: '600' }}>Título *</label>
        <input name="titulo" value={form.titulo} onChange={handleChange} style={inputStyle} />
        {errores.titulo && <Alerta tipo="error">{errores.titulo}</Alerta>}
      </div>
      <div>
        <label style={{ fontWeight: '600' }}>Fecha *</label>
        <input type="date" name="fecha" value={form.fecha} onChange={handleChange} style={inputStyle} />
        {errores.fecha && <Alerta tipo="error">{errores.fecha}</Alerta>}
      </div>
      <div>
        <label style={{ fontWeight: '600' }}>Categoría *</label>
        <select name="categoria" value={form.categoria} onChange={handleChange} style={inputStyle}>
          <option value="">-- Seleccionar --</option>
          <option value="conferencia">Conferencia</option>
          <option value="taller">Taller</option>
          <option value="seminario">Seminario</option>
          <option value="otro">Otro</option>
        </select>
        {errores.categoria && <Alerta tipo="error">{errores.categoria}</Alerta>}
      </div>
      <div>
        <label style={{ fontWeight: '600' }}>Descripción *</label>
        <textarea name="descripcion" rows="3" value={form.descripcion} onChange={handleChange} style={inputStyle} />
        {errores.descripcion && <Alerta tipo="error">{errores.descripcion}</Alerta>}
      </div>
      <div>
        <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <input type="checkbox" name="esPublico" checked={form.esPublico} onChange={handleChange} />
          Evento público
        </label>
      </div>
      <BotonAccion texto="Registrar Evento" variante="primario" disabled={!isFormularioValido()} type="submit" />
      {mensajeExito && (
        <Alerta tipo="exito" titulo="¡Registro exitoso!">
          <pre style={{ whiteSpace: 'pre-wrap', margin: 0 }}>{mensajeExito}</pre>
        </Alerta>
      )}
    </form>
  );
}

const inputStyle = {
  width: '100%',
  padding: '10px',
  marginTop: '4px',
  borderRadius: '8px',
  border: '1px solid #ced4da',
  fontSize: '1rem',
  boxSizing: 'border-box'
};

export default FormularioEvento;