const mongodb = require('../data/database');
const { ObjectId } = require('mongodb');

// GET all doctors
const getAll = async (req, res) => {
    try {
        const result = await mongodb
            .getDb()
            .db()
            .collection('doctors')
            .find()
            .toArray();

        res.status(200).json(result);
    } catch (error) {
        console.log(error);
        res.status(500).json({
            error: 'An error occurred while retrieving doctors.'
        });
    }
};

// GET doctor by ID
const getSingle = async (req, res) => {
    try {
        const doctorId = new ObjectId(req.params.id);

        const result = await mongodb
            .getDb()
            .db()
            .collection('doctors')
            .findOne({ _id: doctorId });

        if (!result) {
            return res.status(404).json({
                error: 'Doctor not found.'
            });
        }

        res.status(200).json(result);

    } catch (error) {
        console.log(error);
        res.status(400).json({
            error: 'Invalid doctor ID.'
        });
    }
};

// CREATE doctor
const createDoctor = async (req, res) => {
    try {
        const {
            name,
            specialty,
            licenseNumber,
            email,
            phone,
            yearsOfExperience,
            availableDays,
            status
        } = req.body;

        if (
            !name ||
            !specialty ||
            !licenseNumber ||
            !email ||
            !phone
        ) {
            return res.status(400).json({
                error: 'Required fields are missing.'
            });
        }

        const doctor = {
            name,
            specialty,
            licenseNumber,
            email,
            phone,
            yearsOfExperience,
            availableDays,
            status,
            createdAt: new Date()
        };

        const response = await mongodb
            .getDb()
            .db()
            .collection('doctors')
            .insertOne(doctor);

        res.status(201).json({
            message: 'Doctor created successfully.',
            doctorId: response.insertedId
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            error: 'An error occurred while creating the doctor.'
        });
    }
};

// UPDATE doctor
const updateDoctor = async (req, res) => {
    try {
        const doctorId = new ObjectId(req.params.id);

        const {
            name,
            specialty,
            licenseNumber,
            email,
            phone,
            yearsOfExperience,
            availableDays,
            status
        } = req.body;

        if (
            !name ||
            !specialty ||
            !licenseNumber ||
            !email ||
            !phone
        ) {
            return res.status(400).json({
                error: 'Required fields are missing.'
            });
        }

        const updatedDoctor = {
            name,
            specialty,
            licenseNumber,
            email,
            phone,
            yearsOfExperience,
            availableDays,
            status,
            updatedAt: new Date()
        };

        const response = await mongodb
            .getDb()
            .db()
            .collection('doctors')
            .updateOne(
                { _id: doctorId },
                {
                    $set: updatedDoctor
                }
            );

        if (response.matchedCount === 0) {
            return res.status(404).json({
                error: 'Doctor not found.'
            });
        }

        res.status(204).send();

    } catch (error) {
        console.log(error);
        res.status(400).json({
            error: 'Invalid doctor ID.'
        });
    }
};

// DELETE doctor
const deleteDoctor = async (req, res) => {
    try {
        const doctorId = new ObjectId(req.params.id);

        const response = await mongodb
            .getDb()
            .db()
            .collection('doctors')
            .deleteOne({ _id: doctorId });

        if (response.deletedCount === 0) {
            return res.status(404).json({
                error: 'Doctor not found.'
            });
        }

        res.status(204).send();

    } catch (error) {
        console.log(error);
        res.status(400).json({
            error: 'Invalid doctor ID.'
        });
    }
};

module.exports = {
    getAll,
    getSingle,
    createDoctor,
    updateDoctor,
    deleteDoctor
};