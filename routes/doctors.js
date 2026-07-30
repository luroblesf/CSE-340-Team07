const express = require('express');
const router = express.Router();

const doctorsController = require('../controllers/doctorsController');

// #swagger.tags = ['Doctors']
router.get('/', doctorsController.getAll);

// #swagger.tags = ['Doctors']
router.get('/:id', doctorsController.getSingle);

// #swagger.tags = ['Doctors']
router.post('/', doctorsController.createDoctor);

// #swagger.tags = ['Doctors']
router.put('/:id', doctorsController.updateDoctor);

// #swagger.tags = ['Doctors']
router.delete('/:id', doctorsController.deleteDoctor);

module.exports = router;