require('dotenv').config();
const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3');
const { open } = require('sqlite');

const app = express();
app.use(cors());
app.use(express.json());

let db;

async function inicializarBaseDeDatos() {
  // 1. Crear / Abrir el archivo de SQLite
  db = await open({
    filename: './database.db',
    driver: sqlite3.Database
  });

  // 2. Activar llaves foráneas obligatorias en SQLite
  await db.exec(`PRAGMA foreign_keys = ON;`);

  // 3. Crear Estructura Completa de tu Script (Si no existe)
  await db.exec(`
    CREATE TABLE IF NOT EXISTS CIUDAD (
        ID_CIUDAD       INTEGER     PRIMARY KEY,
        NOMBRE_CIUDAD   TEXT(80)    NOT NULL,
        DEPARTAMENTO    TEXT(80)    NOT NULL
    );

    CREATE TABLE IF NOT EXISTS CATEGORIA (
        ID_CATEGORIA        INTEGER     PRIMARY KEY,
        NOMBRE_CATEGORIA    TEXT(80)    NOT NULL UNIQUE
    );

    CREATE TABLE IF NOT EXISTS LIMITACION (
        ID_LIMITACION       INTEGER     PRIMARY KEY,
        NOMBRE_LIMITACION   TEXT(100)   NOT NULL UNIQUE
    );

    CREATE TABLE IF NOT EXISTS INTERES (
        ID_INTERES      INTEGER     PRIMARY KEY,
        NOMBRE_INTERES  TEXT(80)    NOT NULL UNIQUE
    );

    CREATE TABLE IF NOT EXISTS EMPRESA (
        NIT              TEXT(20)    PRIMARY KEY,
        NOMBRE_COMERCIAL TEXT(120)  NOT NULL,
        RAZON_SOCIAL     TEXT(150)   NOT NULL,
        CORREO           TEXT(100)   NOT NULL UNIQUE,
        TELEFONO         TEXT(20),
        DIRECCION        TEXT(150),
        ID_CIUDAD        INTEGER     NOT NULL,
        FOREIGN KEY (ID_CIUDAD) REFERENCES CIUDAD(ID_CIUDAD)
    );

    CREATE TABLE IF NOT EXISTS USUARIO (
        CEDULA          TEXT(20)    PRIMARY KEY,
        NOMBRE          TEXT(50)    NOT NULL,
        APELLIDO        TEXT(50)    NOT NULL,
        FECHA_NACIMIENTO TEXT       NOT NULL,
        CORREO          TEXT(100)   NOT NULL UNIQUE,
        ID_CIUDAD       INTEGER     NOT NULL,
        FOREIGN KEY (ID_CIUDAD) REFERENCES CIUDAD(ID_CIUDAD)
    );

    CREATE TABLE IF NOT EXISTS USUARIO_INTERES (
        CEDULA_USUARIO  TEXT(20)    NOT NULL,
        ID_INTERES      INTEGER     NOT NULL,
        ID_CATEGORIA    INTEGER,
        PRIMARY KEY (CEDULA_USUARIO, ID_INTERES),
        FOREIGN KEY (CEDULA_USUARIO)    REFERENCES USUARIO(CEDULA),
        FOREIGN KEY (ID_INTERES)        REFERENCES INTERES(ID_INTERES),
        FOREIGN KEY (ID_CATEGORIA)      REFERENCES CATEGORIA(ID_CATEGORIA)
    );

    CREATE TABLE IF NOT EXISTS USUARIO_LIMITACION (
        CEDULA_USUARIO  TEXT(20)    NOT NULL,
        ID_LIMITACION   INTEGER     NOT NULL,
        PRIMARY KEY (CEDULA_USUARIO, ID_LIMITACION),
        FOREIGN KEY (CEDULA_USUARIO)  REFERENCES USUARIO(CEDULA),
        FOREIGN KEY (ID_LIMITACION)   REFERENCES LIMITACION(ID_LIMITACION)
    );

    CREATE TABLE IF NOT EXISTS ACTIVIDAD (
        ID_ACTIVIDAD        INTEGER     PRIMARY KEY AUTOINCREMENT,
        TITULO              TEXT(120)   NOT NULL,
        DESCRIPCION         TEXT(500),
        ID_CATEGORIA        INTEGER     NOT NULL,
        DESCRIPCION_CORTA   TEXT(150),
        FOREIGN KEY (ID_CATEGORIA) REFERENCES CATEGORIA(ID_CATEGORIA)
    );

    CREATE TABLE IF NOT EXISTS EVENTO (
        ID_EVENTO       INTEGER     PRIMARY KEY AUTOINCREMENT,
        ID_ACTIVIDAD    INTEGER     NOT NULL,
        ID_CIUDAD       INTEGER     NOT NULL,
        CEDULA_ORG      TEXT(20),
        NIT_ORG         TEXT(20),
        FECHA_INICIO    TEXT        NOT NULL,
        FECHA_FIN       TEXT        NOT NULL,
        CUPOS_MAX       INTEGER,
        COSTO           REAL        NOT NULL,
        ESTADO          TEXT(20)    NOT NULL CHECK (ESTADO IN ('ACTIVO','FINALIZADO','CANCELADO')),
        LUGAR_DETALLE   TEXT(150), -- Agregada para saber dirección física del evento
        FOREIGN KEY (ID_ACTIVIDAD)  REFERENCES ACTIVIDAD(ID_ACTIVIDAD),
        FOREIGN KEY (ID_CIUDAD)     REFERENCES CIUDAD(ID_CIUDAD),
        FOREIGN KEY (CEDULA_ORG)    REFERENCES USUARIO(CEDULA),
        FOREIGN KEY (NIT_ORG)       REFERENCES EMPRESA(NIT)
    );

    CREATE TABLE IF NOT EXISTS INSCRIBE (
        CEDULA_USUARIO      TEXT(20)    NOT NULL,
        ID_EVENTO           INTEGER     NOT NULL,
        FECHA_INSCRIPCION   TEXT        NOT NULL,
        PRIMARY KEY (CEDULA_USUARIO, ID_EVENTO),
        FOREIGN KEY (CEDULA_USUARIO)    REFERENCES USUARIO(CEDULA),
        FOREIGN KEY (ID_EVENTO)         REFERENCES EVENTO(ID_EVENTO)
    );
  `);

  // 4. ALIMENTAR DATOS MAESTROS INICIALES (Sólo si están vacíos)
  const checkCiudades = await db.get('SELECT COUNT(*) as total FROM CIUDAD');
  if (checkCiudades.total === 0) {
    await db.run(`INSERT INTO CIUDAD VALUES (1, 'Cali', 'Valle del Cauca'), (2, 'Jamundí', 'Valle del Cauca')`);
    await db.run(`INSERT INTO CATEGORIA VALUES (1, 'Actividad Física'), (2, 'Talleres Creativos'), (3, 'Gastronomía'), (4, 'Charlas')`);
    
    // Insertamos el usuario principal para las pruebas de perfil e inscripción (Esteban)
    await db.run(`INSERT INTO USUARIO VALUES ('1001', 'Esteban', 'Arismendi', '2005-05-15', 'esteban@email.com', 1)`);
    
    // Actividades base conectadas a sus categorías (ID_CATEGORIA)
    await db.run(`INSERT INTO ACTIVIDAD (TITULO, DESCRIPCION, ID_CATEGORIA, DESCRIPCION_CORTA) VALUES 
      ('Yoga para la Salud', 'Clases dirigidas de estiramiento y meditación.', 1, 'Caminatas y estiramiento'),
      ('Taller de Cerámica', 'Espacio artístico para moldear arcilla y pintar.', 2, 'Pintura y modelado'),
      ('Cocina Italiana', 'Aprende recetas clásicas de pastas artesanales.', 3, 'Panadería y pastas'),
      ('Debate de Historia', 'Tertulias de debates sobre sucesos históricos.', 4, 'Charlas y conferencias')`);

    // Eventos vigentes mapeando las actividades de arriba
    await db.run(`INSERT INTO EVENTO (ID_ACTIVIDAD, ID_CIUDAD, FECHA_INICIO, FECHA_FIN, CUPOS_MAX, COSTO, ESTADO, LUGAR_DETALLE) VALUES 
      (1, 1, '2026-06-01', '2026-06-02', 20, 0.0, 'ACTIVO', 'Parque del Norte'),
      (2, 1, '2026-06-05', '2026-06-06', 15, 15000.0, 'ACTIVO', 'Casa de la Cultura'),
      (3, 2, '2026-06-10', '2026-06-11', 10, 30000.0, 'ACTIVO', 'Cocina Comunitaria B/ El Rosario'),
      (4, 1, '2026-06-15', '2026-06-16', 40, 0.0, 'ACTIVO', 'Biblioteca Central')`);

    console.log("🚀 Estructura relacional construida y semillas insertadas con éxito.");
  }

  console.log("💾 Conexión activa al archivo SQLite (database.db).");
}

inicializarBaseDeDatos().catch(err => console.error("Error inicializando SQLite:", err));

// ==========================================
// RUTA GENERAL: Traer Eventos + Actividad (Equivale a un SELECT con INNER JOIN)
// ==========================================
app.get('/api/actividades', async (req, res) => {
  try {
    const query = `
      SELECT 
        E.ID_EVENTO as id,
        A.TITULO as nombre,
        C.NOMBRE_CATEGORIA as categoria,
        A.DESCRIPCION as desc,
        E.FECHA_INICIO as horario,
        E.LUGAR_DETALLE as lugar
      FROM EVENTO E
      INNER JOIN ACTIVIDAD A ON E.ID_ACTIVIDAD = A.ID_ACTIVIDAD
      INNER JOIN CATEGORIA C ON A.ID_CATEGORIA = C.ID_CATEGORIA
      WHERE E.ESTADO = 'ACTIVO'
    `;
    const rows = await db.all(query);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ==========================================
// RUTA COMPLEMENTARIA: Insertar Actividad + Evento rápido
// ==========================================
app.post('/api/actividades', async (req, res) => {
  const { nombre, categoria, desc, horario, lugar } = req.body;
  try {
    // 1. Buscamos el ID de la categoría por el texto recibido de React
    const catRow = await db.get('SELECT ID_CATEGORIA FROM CATEGORIA WHERE NOMBRE_CATEGORIA = ?', [categoria]);
    const idCategoria = catRow ? catRow.ID_CATEGORIA : 1;

    // 2. Insertamos en ACTIVIDAD
    const resultAct = await db.run(
      `INSERT INTO ACTIVIDAD (TITULO, DESCRIPCION, ID_CATEGORIA, DESCRIPCION_CORTA) VALUES (?, ?, ?, ?)`,
      [nombre, desc, idCategoria, desc.substring(0, 50)]
    );
    const nuevoIdActividad = resultAct.lastID;

    // 3. Insertamos su ejecución inmediata en EVENTO (Costo 0, Estado ACTIVO)
    await db.run(
      `INSERT INTO EVENTO (ID_ACTIVIDAD, ID_CIUDAD, FECHA_INICIO, FECHA_FIN, CUPOS_MAX, COSTO, ESTADO, LUGAR_DETALLE) 
       VALUES (?, 1, ?, ?, 25, 0.0, 'ACTIVO', ?)`,
      [nuevoIdActividad, horario, horario, lugar]
    );

    res.json({ success: true, message: "¡Insert relacional realizado con éxito en SQLite!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Servidor backend escuchando en http://localhost:${PORT}`);
});