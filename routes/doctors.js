const express = require('express');
const router = express.Router();

const doctorsController = require('../controllers/doctorsController');
const isAuthenticated = require('../middleware/authenticate');
const validateDoctor = require('../middleware/validateDoctor');


// #swagger.tags = ['Doctors']
router.get('/', doctorsController.getAll);


// #swagger.tags = ['Doctors']
router.get('/:id', doctorsController.getSingle);


// #swagger.tags = ['Doctors']
router.post(
    '/',
    isAuthenticated,
    validateDoctor,
    doctorsController.createDoctor
);


// #swagger.tags = ['Doctors']
router.put(
    '/:id',
    isAuthenticated,
    validateDoctor,
    doctorsController.updateDoctor
);


// #swagger.tags = ['Doctors']
router.delete(
    '/:id',
    doctorsController.deleteDoctor
);


module.exports = router;