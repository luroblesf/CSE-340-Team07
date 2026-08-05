const mongodb = require('../data/database');
const { ObjectId } = require('mongodb');

// GET all appointments
const getAll = async (req, res) => {
    try {
        const result = await mongodb
            .getDb()
            .db()
            .collection('appointments')
            .find()
            .toArray();

        res.status(200).json(result);

    } catch (error) {
        console.log(error);
        res.status(500).json({
            error: 'An error occurred while retrieving appointments.'
        });
    }
};

// GET appointment by ID
const getSingle = async (req, res) => {
    try {
        const appointmentId = new ObjectId(req.params.id);

        const result = await mongodb
            .getDb()
            .db()
            .collection('appointments')
            .findOne({ _id: appointmentId });

        if (!result) {
            return res.status(404).json({
                error: 'Appointment not found.'
            });
        }

        res.status(200).json(result);

    } catch (error) {
        console.log(error);
        res.status(400).json({
            error: 'Invalid appointment ID.'
        });
    }
};

// CREATE appointment
const createAppointment = async (req, res) => {
    try {

        const {
            patientId,
            doctorId,
            appointmentDate,
            appointmentTime,
            reason,
            status,
            notes
        } = req.body;

        if (
            !patientId ||
            !doctorId ||
            !appointmentDate ||
            !appointmentTime ||
            !reason
        ) {
            return res.status(400).json({
                error: 'Required fields are missing.'
            });
        }

        const appointment = {
            patientId,
            doctorId,
            appointmentDate,
            appointmentTime,
            reason,
            status,
            notes,
            createdAt: new Date()
        };

        const response = await mongodb
            .getDb()
            .db()
            .collection('appointments')
            .insertOne(appointment);

        res.status(201).json({
            message: 'Appointment created successfully.',
            appointmentId: response.insertedId
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            error: 'An error occurred while creating the appointment.'
        });
    }
};

// UPDATE appointment
const updateAppointment = async (req, res) => {
    try {

        const appointmentId = new ObjectId(req.params.id);

        const {
            patientId,
            doctorId,
            appointmentDate,
            appointmentTime,
            reason,
            status,
            notes
        } = req.body;

        if (
            !patientId ||
            !doctorId ||
            !appointmentDate ||
            !appointmentTime ||
            !reason
        ) {
            return res.status(400).json({
                error: 'Required fields are missing.'
            });
        }

        const updatedAppointment = {
            patientId,
            doctorId,
            appointmentDate,
            appointmentTime,
            reason,
            status,
            notes,
            updatedAt: new Date()
        };

        const response = await mongodb
            .getDb()
            .db()
            .collection('appointments')
            .updateOne(
                { _id: appointmentId },
                {
                    $set: updatedAppointment
                }
            );

        if (response.matchedCount === 0) {
            return res.status(404).json({
                error: 'Appointment not found.'
            });
        }

        res.status(204).send();

    } catch (error) {
        console.log(error);
        res.status(400).json({
            error: 'Invalid appointment ID.'
        });
    }
};

// DELETE appointment
const deleteAppointment = async (req, res) => {
    try {

        const appointmentId = new ObjectId(req.params.id);

        const response = await mongodb
            .getDb()
            .db()
            .collection('appointments')
            .deleteOne({ _id: appointmentId });

        if (response.deletedCount === 0) {
            return res.status(404).json({
                error: 'Appointment not found.'
            });
        }

        res.status(204).send();

    } catch (error) {
        console.log(error);
        res.status(400).json({
            error: 'Invalid appointment ID.'
        });
    }
};

module.exports = {
    getAll,
    getSingle,
    createAppointment,
    updateAppointment,
    deleteAppointment
};