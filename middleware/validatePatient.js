const validatePatient = (req, res, next) => {

    const {
        firstName,
        lastName,
        dateOfBirth,
        gender,
        email
    } = req.body;


    if (
        !firstName ||
        !lastName ||
        !dateOfBirth ||
        !gender ||
        !email
    ) {
        return res.status(400).json({
            message: "Missing required patient fields"
        });
    }


    next();
};


module.exports = validatePatient;