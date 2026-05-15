import React, { useState } from 'react';
import './SubirActividad.css';

function SubirActividad({ agregarNuevaActividad, setPestana }) {
  const [formulario, setFormulario] = useState({
    titulo: '',
    categoria: 'Actividad Física',
    desc: '',
    horario: '',
    lugar: ''
  });

  const manejarCambio = (e) => {
    const { name, value } = e.target;
    setFormulario({ ...formulario, [name]: value });
  };

  const manejarEnvio = (e) => {
    e.preventDefault();
    
    // Creamos el objeto con la estructura que maneja la app
    const nuevaActividad = {
      id: Date.now(), // Genera un ID único temporal
      nombre: formulario.titulo,
      categoria: formulario.categoria, // Guardamos la categoría para saber a cuál pertenece
      desc: formulario.desc,
      horario: formulario.horario,
      lugar: formulario.lugar
    };

    // Enviamos la actividad al estado global de App.jsx
    agregarNuevaActividad(nuevaActividad);
    
    alert('¡Actividad registrada exitosamente en la base de datos simulada!');
    setPestana('inicio'); // Redireccionamos al inicio para ver el cambio
  };

  return (
    <div className="subir-container">
      <h2>Subir Nueva Actividad</h2>
      <p className="subir-subtitulo">Propón un nuevo espacio para la comunidad de Club +55.</p>
      
      <form onSubmit={manejarEnvio} className="subir-form">
        <div className="form-group">
          <label>Título de la actividad:</label>
          <input type="text" name="titulo" value={formulario.titulo} onChange={manejarCambio} required placeholder="Ej. Torneo de Ajedrez Rápido" />
        </div>

        <div className="form-group">
          <label>Categoría correspondiente:</label>
          <select name="categoria" value={formulario.categoria} onChange={manejarCambio}>
            <option value="Actividad Física">Actividad Física</option>
            <option value="Talleres Creativos">Talleres Creativos</option>
            <option value="Gastronomía">Gastronomía</option>
            <option value="Charlas">Charlas</option>
          </select>
        </div>

        <div className="form-group">
          <label>Horario:</label>
          <input type="text" name="horario" value={formulario.horario} onChange={manejarCambio} required placeholder="Ej. Sábados de 9:00 AM a 11:00 AM" />
        </div>

        <div className="form-group">
          <label>Lugar / Punto de encuentro:</label>
          <input type="text" name="lugar" value={formulario.lugar} onChange={manejarCambio} required placeholder="Ej. Salón Comunal o Enlace de Zoom" />
        </div>

        <div className="form-group">
          <label>Descripción breve:</label>
          <textarea name="desc" value={formulario.desc} onChange={manejarCambio} required placeholder="Explica detalladamente de qué trata la actividad..." rows="4" />
        </div>

        <button type="submit" className="btn-subir-actividad">Publicar Actividad</button>
      </form>
    </div>
  );
}

export default SubirActividad;