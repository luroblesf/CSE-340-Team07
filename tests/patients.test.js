const request = require('supertest');
const app = require('../app');


describe('Patients GET endpoints', () => {


    test('GET /patients should return 200', async () => {

        const response = await request(app)
            .get('/patients');

        expect(response.statusCode)
            .toBe(200);

    });



    test('GET /patients/:id should return 200 or 404', async () => {

        const response = await request(app)
            .get('/patients/64f000000000000000000000');

        expect([200, 400, 404])
            .toContain(response.statusCode);

    });


});