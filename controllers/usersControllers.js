const mongodb = require('../data/database');
const { ObjectId } = require('mongodb');

// GET all users
const getAll = async (req, res) => {
    try {
        const result = await mongodb
            .getDb()
            .db()
            .collection('users')
            .find()
            .toArray();

        res.status(200).json(result);

    } catch (error) {
        console.log(error);
        res.status(500).json({
            error: 'An error occurred while retrieving users.'
        });
    }
};

// GET user by ID
const getSingle = async (req, res) => {
    try {
        const userId = new ObjectId(req.params.id);

        const result = await mongodb
            .getDb()
            .db()
            .collection('users')
            .findOne({ _id: userId });

        if (!result) {
            return res.status(404).json({
                error: 'User not found.'
            });
        }

        res.status(200).json(result);

    } catch (error) {
        console.log(error);
        res.status(400).json({
            error: 'Invalid user ID.'
        });
    }
};

// CREATE user
const createUser = async (req, res) => {
    try {

        const {
            firstName,
            lastName,
            email,
            role,
            profileImage,
            oauthProvider,
            isActive
        } = req.body;

        if (
            !firstName ||
            !lastName ||
            !email ||
            !role
        ) {
            return res.status(400).json({
                error: 'Required fields are missing.'
            });
        }

        const user = {
            firstName,
            lastName,
            email,
            role,
            profileImage,
            oauthProvider,
            isActive,
            createdAt: new Date()
        };

        const response = await mongodb
            .getDb()
            .db()
            .collection('users')
            .insertOne(user);

        res.status(201).json({
            message: 'User created successfully.',
            userId: response.insertedId
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            error: 'An error occurred while creating the user.'
        });
    }
};

// UPDATE user
const updateUser = async (req, res) => {
    try {

        const userId = new ObjectId(req.params.id);

        const {
            firstName,
            lastName,
            email,
            role,
            profileImage,
            oauthProvider,
            isActive
        } = req.body;

        if (
            !firstName ||
            !lastName ||
            !email ||
            !role
        ) {
            return res.status(400).json({
                error: 'Required fields are missing.'
            });
        }

        const updatedUser = {
            firstName,
            lastName,
            email,
            role,
            profileImage,
            oauthProvider,
            isActive,
            updatedAt: new Date()
        };

        const response = await mongodb
            .getDb()
            .db()
            .collection('users')
            .updateOne(
                { _id: userId },
                {
                    $set: updatedUser
                }
            );

        if (response.matchedCount === 0) {
            return res.status(404).json({
                error: 'User not found.'
            });
        }

        res.status(204).send();

    } catch (error) {
        console.log(error);
        res.status(400).json({
            error: 'Invalid user ID.'
        });
    }
};

// DELETE user
const deleteUser = async (req, res) => {
    try {

        const userId = new ObjectId(req.params.id);

        const response = await mongodb
            .getDb()
            .db()
            .collection('users')
            .deleteOne({ _id: userId });

        if (response.deletedCount === 0) {
            return res.status(404).json({
                error: 'User not found.'
            });
        }

        res.status(204).send();

    } catch (error) {
        console.log(error);
        res.status(400).json({
            error: 'Invalid user ID.'
        });
    }
};

module.exports = {
    getAll,
    getSingle,
    createUser,
    updateUser,
    deleteUser
};