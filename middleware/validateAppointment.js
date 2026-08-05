const validateAppointment = (req, res, next) => {

    const {
        patientId,
        doctorId,
        appointmentDate,
        appointmentTime,
        reason,
        status
    } = req.body;


    if (
        !patientId ||
        !doctorId ||
        !appointmentDate ||
        !appointmentTime ||
        !reason ||
        !status
    ) {
        return res.status(400).json({
            message: "Missing required appointment fields"
        });
    }


    next();
};


module.exports = validateAppointment;