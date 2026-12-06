const express = require('express');

const app = express();

app.get('/', (req, res) => {
    res.send('Hola Mundo - Practica Final DevOps');
});

module.exports = app;