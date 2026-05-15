import React from 'react';
import './DetalleActividades.css';

function DetalleActividades({ categoria, actividades, onUnirme, onVolver }) {
  // Filtramos las actividades que pertenecen exclusivamente a esta categoría
  const actividadesFiltradas = actividades.filter(act => act.categoria === categoria);

  return (
    <div className="detalle-container">
      <div className="detalle-header">
        <button onClick={onVolver} className="btn-volver-atras">← Volver a categorías</button>
        <h2>Actividades de {categoria}</h2>
      </div>

      {actividadesFiltradas.length === 0 ? (
        <p className="no-eventos">No hay actividades programadas para esta categoría en este momento.</p>
      ) : (
        <div className="lista-disponibles">
          {actividadesFiltradas.map((act) => (
            <div key={act.id} className="actividad-disponible-card">
              <div className="info-evento">
                <h3>{act.nombre}</h3>
                <p>{act.desc}</p>
                {/* Mostramos horario y lugar si vienen del formulario "Subir" */}
                {act.horario && <p><strong>Horario:</strong> {act.horario}</p>}
                {act.lugar && <p><strong>Lugar:</strong> {act.lugar}</p>}
              </div>
              <button 
                onClick={() => onUnirme(act.nombre)} 
                className="btn-unirme"
              >
                Inscribirme / Unirme
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default DetalleActividades;