const request = require('supertest');
const app = require('../app');


describe('Appointments GET endpoints', () => {


    test('GET /appointments should return 200', async () => {

        const response = await request(app)
            .get('/appointments');

        expect(response.statusCode)
            .toBe(200);

    });



    test('GET /appointments/:id should return 200 or 404', async () => {

        const response = await request(app)
            .get('/appointments/64f000000000000000000000');

        expect([200, 400, 404])
            .toContain(response.statusCode);

    });


});