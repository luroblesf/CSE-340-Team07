const express = require('express');
const passport = require('passport');

const router = express.Router();


router.get(
    '/login',
    passport.authenticate('github', {
        scope: ['user:email']
    })
);


router.get(
    '/github/callback',
    passport.authenticate('github', {
        failureRedirect: '/'
    }),
    (req, res) => {

        res.redirect('/profile');

    }
);


router.get('/profile', (req, res) => {

    if (!req.isAuthenticated()) {

        return res.status(401).json({
            message: 'Not authenticated'
        });

    }

    res.status(200).json({
        message: 'Authenticated user',
        user: req.user
    });

});


router.get('/logout', (req, res, next) => {

    req.logout((err) => {

        if (err) {
            return next(err);
        }


        req.session.destroy(() => {

            res.redirect('/');

        });

    });

});


module.exports = router;