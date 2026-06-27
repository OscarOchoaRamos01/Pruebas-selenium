import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

// Habilitar CORS y parsear JSON
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir archivos estáticos del frontend
app.use(express.static(path.join(__dirname, 'public')));

// Base de datos en memoria para docentes (maestros)
let teachers = [
  { id: 1, name: 'Carlos Mendoza', specialty: 'Matemáticas', email: 'carlos.mendoza@colegio.edu' },
  { id: 2, name: 'Ana Rodríguez', specialty: 'Ciencias y Biología', email: 'ana.rodriguez@colegio.edu' }
];

// Endpoint para obtener la lista de docentes
app.get('/api/teachers', (req, res) => {
  res.json(teachers);
});

// Endpoint para agregar un docente
app.post('/api/teachers', (req, res) => {
  const { name, specialty, email } = req.body;

  if (!name || !specialty || !email) {
    return res.status(400).json({ error: 'Todos los campos son obligatorios' });
  }

  const newTeacher = {
    id: teachers.length + 1,
    name, // Vulnerable a Stored XSS si se renderiza con innerHTML en el frontend
    specialty,
    email
  };

  teachers.push(newTeacher);
  res.status(201).json(newTeacher);
});

// VULNERABILIDAD INTENCIONAL 2: Falta de cabeceras de seguridad
// (Express por defecto no incluye Content-Security-Policy, X-Frame-Options, X-Content-Type-Options)
// Esto será detectado por OWASP ZAP como alerta de configuración insegura.

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`=============================================================`);
  console.log(` Servidor de pruebas iniciado en http://localhost:${PORT}`);
  console.log(`=============================================================`);
});
