const express = require('express');
const router = express.Router();

const usersController = require('../controllers/usersControllers');
const validateUser = require('../middleware/validateUser');
const isAuthenticated = require('../middleware/authenticate');

router.get('/',
    /*
    #swagger.tags = ['Users']
    #swagger.summary = 'Get all users'
    */
    usersController.getAll);


router.get('/:id',
    /*
    #swagger.tags = ['Users']
    #swagger.summary = 'Get user by ID'
    */
    usersController.getSingle);


router.post(
    '/',
    /*
    #swagger.tags = ['Users']
    #swagger.summary = 'Create user'
    */
    isAuthenticated,
    validateUser,
    usersController.createUser
);


router.put(
    '/:id',
    /*
    #swagger.tags = ['Users']
    #swagger.summary = 'Update user'
    */
    isAuthenticated,
    validateUser,
    usersController.updateUser
);


router.delete('/:id',
    /*
    #swagger.tags = ['Users']
    #swagger.summary = 'Delete user'
    */
    isAuthenticated,
    usersController.deleteUser);

module.exports = router;