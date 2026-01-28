// Importar librerías necesarias
const express = require('express');
const bodyParser = require('body-parser');

// Crear una instancia de Express
const app = express();

// Usar body-parser para interpretar JSON en las peticiones
app.use(bodyParser.json());

// Simulamos una "base de datos" en memoria para usuarios registrados
const users = [];

// Ruta para registro de usuario
app.post('/register', (req, res) => {
  const { username, password } = req.body;

  // Validar que se reciban usuario y contraseña
  if (!username || !password) {
    return res.status(400).json({ error: 'Usuario y contraseña son requeridos' });
  }

  // Verificar si el usuario ya existe
  const userExists = users.find(user => user.username === username);
  if (userExists) {
    return res.status(409).json({ error: 'Usuario ya registrado' });
  }

  // Guardar usuario en "base de datos"
  users.push({ username, password });

  // Responder éxito
  res.status(201).json({ message: 'Registro exitoso' });
});

// Ruta para inicio de sesión
app.post('/login', (req, res) => {
  const { username, password } = req.body;

  // Validar que se reciban usuario y contraseña
  if (!username || !password) {
    return res.status(400).json({ error: 'Usuario y contraseña son requeridos' });
  }

  // Buscar usuario en "base de datos"
  const user = users.find(user => user.username === username && user.password === password);

  if (!user) {
    // Usuario o contraseña incorrectos
    return res.status(401).json({ error: 'Error en la autenticación' });
  }

  // Autenticación exitosa
  res.json({ message: 'Autenticación satisfactoria' });
});

// Iniciar servidor en puerto 3000
app.listen(3000, () => {
  console.log('Servidor iniciado en http://localhost:3000');
});