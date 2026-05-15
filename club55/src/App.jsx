import React, { useState } from 'react';
import Navbar from './components/Navbar';
import CategoryCard from './components/CategoryCard';
import Footer from './components/Footer';
import Perfil from './components/Perfil';
import MisActividades from './components/MisActividades';
import SubirActividad from './components/SubirActividad';
import DetalleActividades from './components/DetalleActividades'; // <-- Nueva Importación
import './App.css';

function App() {
  const [pestanaActiva, setPestanaActiva] = useState('inicio');
  
  // NUEVO ESTADO: Guarda qué categoría seleccionó el usuario para ver detalles
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState(null);

  const categorias = [
    { id: 1, nombre: 'Actividad Física', imagen: '/img/ejercicio.jpg' },
    { id: 2, nombre: 'Talleres Creativos', imagen: '/img/arte.jpg' },
    { id: 3, nombre: 'Gastronomía', imagen: '/img/cocina.jpg' },
    { id: 4, nombre: 'Charlas', imagen: '/img/charlas.jpg' },
  ];

  const [listaActividadesGlobal, setListaActividadesGlobal] = useState([
    { id: 101, nombre: 'Yoga para la Salud', categoria: 'Actividad Física', desc: 'Clases de yoga y caminatas suaves.', horario: 'Viernes 8:00 AM', lugar: 'Parque del Norte' },
    { id: 102, nombre: 'Taller de Cerámica', categoria: 'Talleres Creativos', desc: 'Pintura y modelado en arcilla.', horario: 'Jueves 3:00 PM', lugar: 'Casa de la Cultura' },
    { id: 103, nombre: 'Cocina Italiana', categoria: 'Gastronomía', desc: 'Aprende a preparar pastas artesanales.', horario: 'Miércoles 10:00 AM', lugar: 'Cocina Comunitaria' },
    { id: 104, nombre: 'Debate de Historia', categoria: 'Charlas', desc: 'Conferencias sobre hitos históricos.', horario: 'Lunes 4:00 PM', lugar: 'Biblioteca Central' },
  ]);

  const agregarNuevaActividad = (nuevaAct) => {
    setListaActividadesGlobal([...listaActividadesGlobal, nuevaAct]);
  };

  // Función para simular el INSERT INTO inscripciones
  const manejarInscripcion = (nombreActividad) => {
    alert(`¡Te has unido con éxito a: "${nombreActividad}"! Tu registro se ha guardado en la base de datos simulada.`);
    // Opcional: Aquí podrías redirigir al usuario a 'mis actividades' si quisieras
    // setPestanaActiva('actividades');
  };

  return (
    <div className="page-container">
      {/* Reseteamos la categoría seleccionada al navegar usando el Navbar */}
      <Navbar setPestana={(p) => { setPestanaActiva(p); setCategoriaSeleccionada(null); }} />
      
      <main className="content-wrap">
        {pestanaActiva === 'inicio' && (
          /* Si hay una categoría seleccionada, mostramos sus detalles; si no, las 4 tarjetas principales */
          categoriaSeleccionada ? (
            <DetalleActividades 
              categoria={categoriaSeleccionada}
              actividades={listaActividadesGlobal}
              onUnirme={manejarInscripcion}
              onVolver={() => setCategoriaSeleccionada(null)}
            />
          ) : (
            <>
              <header className="hero-section">
                <h1>¡Hola! ¿Qué quieres hacer hoy?</h1>
                <p>Encuentra actividades diseñadas especialmente para ti.</p>
              </header>

              <section className="categories-grid">
                {categorias.map((cat) => {
                  const totalActividades = listaActividadesGlobal.filter(act => act.categoria === cat.nombre).length;
                  return (
                    <CategoryCard 
                      key={cat.id} 
                      nombre={cat.nombre} 
                      descripcion={`Contamos con ${totalActividades} espacio(s) disponible(s) actualmente.`} 
                      imagen={cat.imagen}
                      // Pasamos la acción al hacer clic en el botón de la tarjeta
                      onVerActividades={() => setCategoriaSeleccionada(cat.nombre)}
                    />
                  );
                })}
              </section>
            </>
          )
        )}

        {pestanaActiva === 'perfil' && <Perfil />}
        {pestanaActiva === 'actividades' && <MisActividades />}
        {pestanaActiva === 'subir' && (
          <SubirActividad 
            agregarNuevaActividad={agregarNuevaActividad} 
            setPestana={setPestanaActiva} 
          />
        )}
      </main>
      
      <Footer />
    </div>
  );
}

export default App;