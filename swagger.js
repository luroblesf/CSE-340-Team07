const swaggerAutogen = require('swagger-autogen')();

const doc = {
    info: {
        title: "Clinic Management API",
        description:
            "API documentation for managing patients, doctors, and appointments.",
        version: '1.0.0'
    },
    host: 'cse-341-team07.onrender.com',
    schemes: ['https']
};

const outputFile = './swagger-output.json';

const endpointsFiles = [
    './server.js'
];

swaggerAutogen(outputFile, endpointsFiles, doc);