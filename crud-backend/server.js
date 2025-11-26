// crud-backend/server.js

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 4000;
const MONGODB_URI = process.env.MONGODB_URI;

// ----------------------
// CONFIGURACIÓN DE CORS
// ----------------------
const allowedOrigins = [
    "http://localhost:5173",               // Desarrollo local
    "https://frontend-uno.netlify.app/",       
    "https://crud-backend-qphx.onrender.com" // Tu backend en Render
];

app.use(cors({
    origin: function (origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error("CORS bloqueado: dominio no permitido -> " + origin));
        }
    },
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
}));

app.use(express.json());


// ----------------------
// CONEXIÓN A MONGODB
// ----------------------
mongoose.connect(MONGODB_URI)
    .then(() => console.log(' Conectado a MongoDB Atlas'))
    .catch(err => {
        console.error('Error de conexión a MongoDB:', err.message);
        process.exit(1);
    });


// ----------------------
// MODELO
// ----------------------
const Tarea = require('./models/Tareas');


// ----------------------
// HEALTH CHECK
// ----------------------
app.get('/', (req, res) => {
    res.send('API de Tareas funcionando correctamente.');
});


// ----------------------
// CRUD DE TAREAS
// ----------------------

// Crear tarea
app.post('/api/tareas', async (req, res) => {
    try {
        const nuevaTarea = new Tarea(req.body);
        const tareaGuardada = await nuevaTarea.save();
        res.status(201).json(tareaGuardada);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Obtener todas las tareas
app.get('/api/tareas', async (req, res) => {
    try {
        const tareas = await Tarea.find().sort({ createdAt: -1 });
        res.json(tareas);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Actualizar
app.put('/api/tareas/:id', async (req, res) => {
    try {
        const tareaActualizada = await Tarea.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!tareaActualizada) {
            return res.status(404).json({ message: 'Tarea no encontrada' });
        }

        res.json(tareaActualizada);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Eliminar
app.delete('/api/tareas/:id', async (req, res) => {
    try {
        const tareaEliminada = await Tarea.findByIdAndDelete(req.params.id);

        if (!tareaEliminada) {
            return res.status(404).json({ message: 'Tarea no encontrada' });
        }

        res.status(200).json({ message: 'Tarea eliminada con éxito' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


// ----------------------
// INICIAR SERVIDOR
// ----------------------
app.listen(PORT, () => {
    console.log(`🚀 Servidor backend corriendo en http://localhost:${PORT}`);
});
