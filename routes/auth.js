const express = require('express');
const router = express.Router();
const passport = require('passport');


/**
 * GitHub Login
 */
router.get(
    '/github',
    /*
    #swagger.ignore = true
    */
    passport.authenticate('github', {
        scope: ['profile', 'email']
    })
);


/**
 * GitHub Callback
 */
router.get(
    '/github/callback',
    /*
    #swagger.ignore = true
    */
    passport.authenticate('github', {
        failureRedirect: '/login'
    }),
    (req, res) => {
        res.redirect('/profile');
    }
);


/**
 * User Profile
 */
router.get(
    '/profile',
    /*
    #swagger.ignore = true
    */
    (req, res) => {
        if (!req.user) {
            return res.status(401).json({
                message: 'Not authenticated'
            });
        }

        res.json({
            message: 'User profile',
            user: req.user
        });
    }
);


/**
 * Logout
 */
router.get(
    '/logout',
    /*
    #swagger.ignore = true
    */
    (req, res, next) => {
        req.logout((err) => {
            if (err) {
                return next(err);
            }

            req.session.destroy(() => {
                res.json({
                    message: 'Logged out successfully'
                });
            });
        });
    }
);


module.exports = router;