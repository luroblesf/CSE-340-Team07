const request = require('supertest');
const app = require('../app');


describe('Doctors GET endpoints', () => {


    test('GET /doctors should return 200', async () => {

        const response = await request(app)
            .get('/doctors');

        expect(response.statusCode)
            .toBe(200);

    });



    test('GET /doctors/:id should return 200 or 404', async () => {

        const response = await request(app)
            .get('/doctors/64f000000000000000000000');

        expect([200, 400, 404])
            .toContain(response.statusCode);

    });


});