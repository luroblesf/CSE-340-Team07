const validateDoctor = (req, res, next) => {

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
        !phone ||
        !yearsOfExperience ||
        !availableDays ||
        !status
    ) {
        return res.status(400).json({
            message: "Missing required doctor fields"
        });
    }


    next();
};


module.exports = validateDoctor;