const express = require('express');
const router = express.Router();

const appointmentsController = require('../controllers/appointmentsController');
const validateAppointment = require('../middleware/validateAppointment');
const isAuthenticated = require('../middleware/authenticate');

router.get('/',
    /*
    #swagger.tags = ['Appointments']
    #swagger.summary = 'Get all appointments'
    */
    appointmentsController.getAll);

// #swagger.tags = ['Appointments']
router.get('/:id',
    /*
    #swagger.tags = ['Appointments']
    #swagger.summary = 'Get appointment by ID'
    */
    appointmentsController.getSingle);

// #swagger.tags = ['Appointments']
router.post(
    '/',
    /*
    #swagger.tags = ['Appointments']
    #swagger.summary = 'Create appointment'
    */
    isAuthenticated,
    validateAppointment,
    appointmentsController.createAppointment
);

// #swagger.tags = ['Appointments']
router.put(
    '/:id',
    /*
    #swagger.tags = ['Appointments']
    #swagger.summary = 'Update appointment'
    */
    isAuthenticated,
    validateAppointment,
    appointmentsController.updateAppointment
);

router.delete('/:id',
    /*
    #swagger.tags = ['Appointments']
    #swagger.summary = 'Delete appointment'
    */
    isAuthenticated,
    appointmentsController.deleteAppointment);

module.exports = router;