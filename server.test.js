const request = require('supertest');
const app = require('./server');

describe('Pruebas del API', () => {
  it('Debe retornar status 200 y el mensaje de Hola Mundo', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('mensaje', '¡Hola Mundo desde Node.js sk8 juanito CI/CD!');
  });
});
