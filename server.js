const express = require('express');
const jwt = require('jsonwebtoken');
const { Pool } = require('pg');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

const pool = new Pool({
    user: 'admin',
    host: '10.0.1.96',
    database: 'cruzazul',
    password: 'admin',
    port: 5432,
});

const SECRET_KEY = 'CruzAzul_Seguridad_2026_ERP';

app.get('/', (req, res) => res.send('<h2>Portal ERP Cruz Azul - Activo</h2>'));

app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    if (username === 'admin' && password === 'password123') {
        const token = jwt.sign({ usuario: username }, SECRET_KEY, { expiresIn: '1h' });
        res.json({ success: true, token: token });
    } else {
        res.status(401).json({ success: false, message: 'Acceso denegado.' });
    }
});

app.listen(3000, () => console.log('Servidor corriendo en el puerto 3000'));