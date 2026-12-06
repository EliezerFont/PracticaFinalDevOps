const obtenerMensaje = require('../mensaje');

test('Debe retornar el mensaje Hola Mundo', () => {
    expect(obtenerMensaje()).toBe(
        'Hola Mundo - Practica Final DevOps'
    );
});