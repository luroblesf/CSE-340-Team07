const express = require('express');
const router = express.Router();

const patientsController = require('../controllers/patientsController');
const isAuthenticated = require('../middleware/authenticate');
const validatePatient = require('../middleware/validatePatient');

router.get('/',
    /*
    #swagger.tags = ['Patients']
    #swagger.summary = 'Get all patients'
    */
    patientsController.getAll);


router.get(
    '/:id',
    /*
    #swagger.tags = ['Patients']
    #swagger.summary = 'Get patient by ID'
    */
    patientsController.getSingle
);

router.post(
    '/',
    /*
    #swagger.tags = ['Patients']
    #swagger.summary = 'Create patient'
    */
    isAuthenticated,
    validatePatient,
    patientsController.createPatient
);


router.put(
    '/:id',
    /*
    #swagger.tags = ['Patients']
    #swagger.summary = 'Update patient'
    */
    isAuthenticated,
    validatePatient,
    patientsController.updatePatient
);


router.delete(
    '/:id',
    isAuthenticated,
    (req, res) => {
        console.log('DELETE AUTH:', req.isAuthenticated());

        return res.status(200).json({
            authenticated: req.isAuthenticated(),
            message: 'DELETE protegido. NO se eliminó el paciente.'
        });
    }
);

module.exports = router;