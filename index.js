const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors());

const Ubicacion = require('./models/Ubicacion');

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.log('Error connecting to MongoDB:', err));

app.post('/api/data', (req, res) => {
    const datosRecibidos = req.body;
    console.log('Datos recibidos:', datosRecibidos);
    res.status(200).json({ message: 'Datos recibidos correctamente del servidor', recibidos: datosRecibidos });
});

app.post('/api/ubicacion', async (req, res) => {
    try {
        const nuevaUbicacion = new Ubicacion(req.body);
        await nuevaUbicacion.save();
        res.status(201).json({ message: 'Ubicación guardada correctamente' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.listen(process.env.PORT, () => console.log(`Servidor activo en el puerto ${process.env.PORT}`));