const request = require('supertest');
const app = require('../app');


describe('Users GET endpoints', () => {


    test('GET /users should return 200', async () => {

        const response = await request(app)
            .get('/users');

        expect(response.statusCode)
            .toBe(200);

    });



    test('GET /users/:id should return 200 or 404', async () => {

        const response = await request(app)
            .get('/users/64f000000000000000000000');

        expect([200, 400, 404])
            .toContain(response.statusCode);

    });


});