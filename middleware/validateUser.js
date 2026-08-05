const validateUser = (req, res, next) => {

    const {
        firstName,
        lastName,
        email,
        role
    } = req.body;


    if (
        !firstName ||
        !lastName ||
        !email ||
        !role
    ) {
        return res.status(400).json({
            message: "Missing required user fields"
        });
    }


    next();
};


module.exports = validateUser;