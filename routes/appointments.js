const express = require('express');
const router = express.Router();

const appointmentsController = require('../controllers/appointmentsController');
const validateAppointment = require('../middleware/validateAppointment');
const isAuthenticated = require('../middleware/authenticate');

// #swagger.tags = ['Appointments']
router.get('/', appointmentsController.getAll);

// #swagger.tags = ['Appointments']
router.get('/:id', appointmentsController.getSingle);

// #swagger.tags = ['Appointments']
router.post(
    '/',
    isAuthenticated,
    validateAppointment,
    appointmentsController.createAppointment
);

// #swagger.tags = ['Appointments']
router.put(
    '/:id',
    isAuthenticated,
    validateAppointment,
    appointmentsController.updateAppointment
);

// #swagger.tags = ['Appointments']
router.delete('/:id', appointmentsController.deleteAppointment);

module.exports = router;