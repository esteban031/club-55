import React from 'react';
import './Navbar.css';

function Navbar({ setPestana }) {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <h1>Club +55</h1>
      </div>
      <ul className="navbar-links">
        <li><button onClick={() => setPestana('inicio')} className="nav-btn">Inicio</button></li>
        <li><button onClick={() => setPestana('actividades')} className="nav-btn">Mis Actividades</button></li>
        <li><button onClick={() => setPestana('perfil')} className="nav-btn">Perfil</button></li>
        {/* NUEVO APARTADO */}
        <li><button onClick={() => setPestana('subir')} className="nav-btn">Subir</button></li>
      </ul>
    </nav>
  );
}

export default Navbar;