const express = require('express');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8080;

const mongodb = require('./data/database');
const patientsRoutes = require('./routes/patients');
const doctorsRoutes = require('./routes/doctors')

const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./swagger-output.json');

app.use(express.json());

// Swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Routes
app.use('/patients', patientsRoutes);
app.use('/doctors', doctorsRoutes);

app.get('/', (req, res) => {
    res.send('Clinical Management API is running successfully!');
});

mongodb.initDb((err) => {
    if (err) {
        console.log(err);
    } else {
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    }
});