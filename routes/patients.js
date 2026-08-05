const express = require('express');
const router = express.Router();

const patientsController = require('../controllers/patientsController');
const isAuthenticated = require('../middleware/authenticate');
const validatePatient = require('../middleware/validatePatient');

// #swagger.tags = ['Patients']
router.get('/', patientsController.getAll);

// #swagger.tags = ['Patients']
router.get('/:id', patientsController.getSingle);

// #swagger.tags = ['Patients']
router.post(
    '/',
    isAuthenticated,
    validatePatient,
    patientsController.createPatient
);

// #swagger.tags = ['Patients']
router.put(
    '/:id',
    isAuthenticated,
    validatePatient,
    patientsController.updatePatient
);

// #swagger.tags = ['Patients']
router.delete('/:id', patientsController.deletePatient);

module.exports = router;