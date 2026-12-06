const express = require('express');
const obtenerMensaje = require('./mensaje');

const app = express();

app.get('/', (req, res) => {
    res.send(obtenerMensaje());
});

module.exports = app;