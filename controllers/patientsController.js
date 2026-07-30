const mongodb = require('../data/database');
const ObjectId = require('mongodb').ObjectId;

const getAll = async (req, res) => {
    try {

        const db = mongodb.getDb().db();

        const result = await db
            .collection('patients')
            .find()
            .toArray();

        res.status(200).json(result);

    } catch (error) {
        console.log(error);
        res.status(500).json({
            error: 'An error occurred while retrieving patients.'
        });
    }
};

const getSingle = async (req, res) => {
    try {
        const patientId = new ObjectId(req.params.id);

        const result = await mongodb
            .getDb()
            .db()
            .collection('patients')
            .findOne({ _id: patientId });

        if (!result) {
            return res.status(404).json({
                error: 'Patient not found.'
            });
        }

        res.status(200).json(result);
    } catch (error) {
        res.status(400).json({
            error: 'Invalid patient ID.'
        });
    }
};

const createPatient = async (req, res) => {
    try {
        const {
            firstName,
            lastName,
            dateOfBirth,
            gender,
            phone,
            email,
            address,
            emergencyContact,
            emergencyPhone,
            medicalHistory
        } = req.body;

        if (
            !firstName ||
            !lastName ||
            !dateOfBirth ||
            !gender ||
            !phone ||
            !email
        ) {
            return res.status(400).json({
                error: 'Required fields are missing.'
            });
        }

        const patient = {
            firstName,
            lastName,
            dateOfBirth,
            gender,
            phone,
            email,
            address,
            emergencyContact,
            emergencyPhone,
            medicalHistory,
            createdAt: new Date()
        };

        const response = await mongodb
            .getDb()
            .db()
            .collection('patients')
            .insertOne(patient);

        res.status(201).json({
            message: 'Patient created successfully.',
            patientId: response.insertedId
        });
    } catch (error) {
        res.status(500).json({
            error: 'An error occurred while creating the patient.'
        });
    }
};

const updatePatient = async (req, res) => {
    try {
        const patientId = new ObjectId(req.params.id);

        const {
            firstName,
            lastName,
            dateOfBirth,
            gender,
            phone,
            email,
            address,
            emergencyContact,
            emergencyPhone,
            medicalHistory
        } = req.body;

        if (
            !firstName ||
            !lastName ||
            !dateOfBirth ||
            !gender ||
            !phone ||
            !email
        ) {
            return res.status(400).json({
                error: 'Required fields are missing.'
            });
        }

        const updatedPatient = {
            firstName,
            lastName,
            dateOfBirth,
            gender,
            phone,
            email,
            address,
            emergencyContact,
            emergencyPhone,
            medicalHistory,
            updatedAt: new Date()
        };

        const response = await mongodb
            .getDb()
            .db()
            .collection('patients')
            .replaceOne(
                { _id: patientId },
                updatedPatient
            );

        if (response.matchedCount === 0) {
            return res.status(404).json({
                error: 'Patient not found.'
            });
        }

        res.status(204).send();
    } catch (error) {
        res.status(400).json({
            error: 'Invalid patient ID.'
        });
    }
};

const deletePatient = async (req, res) => {
    try {
        const patientId = new ObjectId(req.params.id);

        const response = await mongodb
            .getDb()
            .db()
            .collection('patients')
            .deleteOne({ _id: patientId });

        if (response.deletedCount === 0) {
            return res.status(404).json({
                error: 'Patient not found.'
            });
        }

        res.status(204).send();
    } catch (error) {
        res.status(400).json({
            error: 'Invalid patient ID.'
        });
    }
};

module.exports = {
    getAll,
    getSingle,
    createPatient,
    updatePatient,
    deletePatient
};