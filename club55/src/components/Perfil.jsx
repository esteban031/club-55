import React, { useState } from 'react';
import './Perfil.css';

function Perfil() {
  // 1. Datos simulados que vendrían de un: SELECT * FROM usuarios WHERE id = 1;
  const [usuario, setUsuario] = useState({
    nombre: 'Esteban',
    apellido: 'Arismendi',
    correo: 'esteban@email.com',
    telefono: '3001234567',
    preferencia: 'Gastronomía'
  });

  // Estado para controlar si estamos en modo lectura o modo edición
  const [editando, setEditando] = useState(false);

  // 2. Estado temporal para almacenar lo que el usuario escribe en el formulario
  const [datosFormulario, setDatosFormulario] = useState({ ...usuario });

  // Función para capturar los cambios de cualquier input dinámicamente
  const manejarCambioInput = (e) => {
    const { name, value } = e.target;
    setDatosFormulario({
      ...datosFormulario,
      [name]: value
    });
  };

  const guardarCambios = (e) => {
    e.preventDefault(); // Evita que la página se recargue al enviar el formulario
    
    // 3. Aquí es donde se ejecutaría el: UPDATE usuarios SET ... WHERE id = 1;
    setUsuario({ ...datosFormulario });
    setEditando(false);
    alert('¡Todos los datos han sido actualizados en la base de datos simulada!');
  };

  const cancelarEdicion = () => {
    setDatosFormulario({ ...usuario }); // Reestablece los campos a los valores originales
    setEditando(false);
  };

  return (
    <div className="perfil-container">
      <h2>Mi Perfil de Usuario</h2>
      <div className="perfil-card">
        
        {!editando ? (
          /* MODO VISUALIZACIÓN (Equivale a mostrar el resultado de un SELECT) */
          <div className="perfil-info">
            <p><strong>Nombre completo:</strong> {usuario.nombre} {usuario.apellido}</p>
            <p><strong>Correo electrónico:</strong> {usuario.correo}</p>
            <p><strong>Teléfono de contacto:</strong> {usuario.telefono}</p>
            <p><strong>Interés principal:</strong> {usuario.preferencia}</p>
            
            <div className="perfil-acciones">
              <button onClick={() => setEditando(true)} className="btn-editar">
                Editar mis datos
              </button>
            </div>
          </div>
        ) : (
          /* MODO EDICIÓN (Formulario que preparará los datos para el UPDATE) */
          <form onSubmit={guardarCambios} className="perfil-formulario">
            
            <div className="form-group">
              <label>Nombre:</label>
              <input 
                type="text" 
                name="nombre" 
                value={datosFormulario.nombre} 
                onChange={manejarCambioInput}
                required
              />
            </div>

            <div className="form-group">
              <label>Apellido:</label>
              <input 
                type="text" 
                name="apellido" 
                value={datosFormulario.apellido} 
                onChange={manejarCambioInput}
                required
              />
            </div>

            <div className="form-group">
              <label>Correo Electrónico:</label>
              <input 
                type="email" 
                name="correo" 
                value={datosFormulario.correo} 
                onChange={manejarCambioInput}
                required
              />
            </div>

            <div className="form-group">
              <label>Teléfono:</label>
              <input 
                type="text" 
                name="telefono" 
                value={datosFormulario.telefono} 
                onChange={manejarCambioInput}
                required
              />
            </div>

            <div className="form-group">
              <label>Categoría preferida:</label>
              <select 
                name="preferencia" 
                value={datosFormulario.preferencia} 
                onChange={manejarCambioInput}
              >
                <option value="Actividad Física">Actividad Física</option>
                <option value="Talleres Creativos">Talleres Creativos</option>
                <option value="Gastronomía">Gastronomía</option>
                <option value="Charlas">Charlas</option>
              </select>
            </div>

            <div className="perfil-acciones">
              <button type="submit" className="btn-guardar">Guardar cambios</button>
              <button type="button" onClick={cancelarEdicion} className="btn-cancelar">Cancelar</button>
            </div>

          </form>
        )}
      </div>
    </div>
  );
}

export default Perfil;