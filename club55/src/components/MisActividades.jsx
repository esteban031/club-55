import React, { useState } from 'react';
import './MisActividades.css';

function MisActividades() {
  // Simulamos los registros que traería un JOIN de tu base de datos
  const [misActividades, setMisActividades] = useState([
    { id: 101, titulo: 'Club de Lectura Vespertino', categoria: 'Charlas', horario: 'Lunes 4:00 PM', lugar: 'Biblioteca Central' },
    { id: 102, titulo: 'Taller de Panadería Artesanal', categoria: 'Gastronomía', horario: 'Miércoles 10:00 AM', lugar: 'Cocina Comunitaria' },
    { id: 103, titulo: 'Yoga para la Salud', categoria: 'Actividad Física', horario: 'Viernes 8:00 AM', lugar: 'Parque del Norte' }
  ]);

  // Función para simular la eliminación de un registro (DELETE en SQL)
  const eliminarActividad = (id, titulo) => {
    const confirmar = window.confirm(`¿Estás seguro de que deseas cancelar tu inscripción a: ${titulo}?`);
    if (confirmar) {
      // Filtramos el arreglo para quitar la actividad eliminada
      const nuevoArreglo = misActividades.filter(actividad => actividad.id !== id);
      setMisActividades(nuevoArreglo);
      alert('¡Inscripción cancelada en la base de datos simulada!');
    }
  };

  return (
    <div className="actividades-usuario-container">
      <h2>Mis Actividades Inscritas</h2>
      <p className="subtitulo-actividades">Aquí puedes gestionar los eventos a los que te has anotado.</p>

      {misActividades.length === 0 ? (
        <div className="no-actividades">
          <p>No estás inscrito en ninguna actividad todavía.</p>
          <p>¡Ve a la sección de Inicio para explorar categorías!</p>
        </div>
      ) : (
        <div className="lista-actividades">
          {misActividades.map((act) => (
            <div key={act.id} className="actividad-item-card">
              <div className="actividad-detalles">
                <span className="badge-categoria">{act.categoria}</span>
                <h3>{act.titulo}</h3>
                <p><strong>Horario:</strong> {act.horario}</p>
                <p><strong>Lugar:</strong> {act.lugar}</p>
              </div>
              <div className="actividad-lista-acciones">
                <button 
                  onClick={() => eliminarActividad(act.id, act.titulo)} 
                  className="btn-cancelar-registro"
                >
                  Cancelar asistencia
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MisActividades;