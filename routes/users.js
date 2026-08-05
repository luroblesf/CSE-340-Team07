const express = require('express');
const router = express.Router();

const usersController = require('../controllers/usersControllers');
const validateUser = require('../middleware/validateUser');
const isAuthenticated = require('../middleware/authenticate');

// #swagger.tags = ['Users']
router.get('/', usersController.getAll);

// #swagger.tags = ['Users']
router.get('/:id', usersController.getSingle);

// #swagger.tags = ['Users']
router.post(
    '/',
    isAuthenticated,
    validateUser,
    usersController.createUser
);

// #swagger.tags = ['Users']
router.put(
    '/:id',
    isAuthenticated,
    validateUser,
    usersController.updateUser
);

// #swagger.tags = ['Users']
router.delete('/:id', usersController.deleteUser);

module.exports = router;