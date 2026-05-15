import React from 'react';
import './CategoryCard.css';

// Añadimos la prop 'onVerActividades'
function CategoryCard({ nombre, descripcion, imagen, onVerActividades }) {
  return (
    <div className="card">
      <div className="card-image">
        <img src={imagen} alt={nombre} className="category-img" />
      </div>
      <div className="card-content">
        <h3>{nombre}</h3>
        <p>{descripcion}</p>
        {/* Ejecutamos la función pasando el nombre de esta categoría */}
        <button onClick={onVerActividades} className="btn-ver">Ver actividades</button>
      </div>
    </div>
  );
}

export default CategoryCard;