const express = require('express');
const router = express.Router();

const doctorsController = require('../controllers/doctorsController');
const isAuthenticated = require('../middleware/authenticate');
const validateDoctor = require('../middleware/validateDoctor');



router.get('/',
    /*
    #swagger.tags = ['Doctors']
    #swagger.summary = 'Get all doctors'
    */
    doctorsController.getAll);


// #swagger.tags = ['Doctors']
router.get('/:id',
    /*
    #swagger.tags = ['Doctors']
    #swagger.summary = 'Get doctor by ID'
    */
    doctorsController.getSingle);


// #swagger.tags = ['Doctors']
router.post(
    '/',
    /*
    #swagger.tags = ['Doctors']
    #swagger.summary = 'Create doctor'
    */
    isAuthenticated,
    validateDoctor,
    doctorsController.createDoctor
);


// #swagger.tags = ['Doctors']
router.put(
    '/:id',
    /*
    #swagger.tags = ['Doctors']
    #swagger.summary = 'Update doctor'
    */
    isAuthenticated,
    validateDoctor,
    doctorsController.updateDoctor
);


// #swagger.tags = ['Doctors']
router.delete(
    '/:id',
    /*
    #swagger.tags = ['Doctors']
    #swagger.summary = 'Delete doctor'
    */
    isAuthenticated,
    doctorsController.deleteDoctor
);


module.exports = router;