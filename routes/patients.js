const express = require('express');
const router = express.Router();

const patientsController = require('../controllers/patientsController');

// #swagger.tags = ['Patients']
router.get('/', patientsController.getAll);

// #swagger.tags = ['Patients']
router.get('/:id', patientsController.getSingle);

// #swagger.tags = ['Patients']
router.post('/', patientsController.createPatient);

// #swagger.tags = ['Patients']
router.put('/:id', patientsController.updatePatient);

// #swagger.tags = ['Patients']
router.delete('/:id', patientsController.deletePatient);

module.exports = router;