const request = require('supertest');
const app = require('../app');

describe('Prueba de la aplicacion Hola Mundo', () => {

    test('Debe responder con un estado 200', async () => {
        const response = await request(app).get('/');

        expect(response.statusCode).toBe(200);
    });

    test('Debe mostrar el mensaje Hola Mundo', async () => {
        const response = await request(app).get('/');

        expect(response.text).toBe(
            'Hola Mundo - Practica Final DevOps'
        );
    });

});