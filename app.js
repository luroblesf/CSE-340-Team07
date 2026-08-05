const express = require('express');
const session = require('express-session');
const swaggerUi = require('swagger-ui-express');
const cors = require('cors');

const passport = require('./config/passport');

const swaggerDocument = require('./swagger-output.json');

const authRoutes = require('./routes/auth');
const patientsRoutes = require('./routes/patients');
const doctorsRoutes = require('./routes/doctors');
const appointmentsRoutes = require('./routes/appointments');
const usersRoutes = require('./routes/users');


const app = express();


app.set('trust proxy', 1);


app.use(express.json());
app.use(cors());


app.use(
    session({
        secret: process.env.SESSION_SECRET,
        resave: false,
        saveUninitialized: false,
        cookie: {
            secure: process.env.NODE_ENV === 'production'
        }
    })
);


app.use(passport.initialize());
app.use(passport.session());


// Swagger
app.use(
    '/api-docs',
    swaggerUi.serve,
    swaggerUi.setup(swaggerDocument)
);


// Authentication
app.use('/', authRoutes);


// API routes
app.use('/patients', patientsRoutes);
app.use('/doctors', doctorsRoutes);
app.use('/appointments', appointmentsRoutes);
app.use('/users', usersRoutes);


// Home
app.get('/', (req, res) => {
    res.send('Clinical Management API is running successfully!');
});


module.exports = app;