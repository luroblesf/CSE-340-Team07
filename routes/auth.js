const express = require('express');
const passport = require('passport');

const router = express.Router();


// Login GitHub
router.get(
    '/login',
    passport.authenticate('github', {
        scope: ['user:email']
    })
);


// #swagger.ignore = true
router.get(
    '/github/callback',
    passport.authenticate('github', {
        failureRedirect: '/'
    }),
    (req, res) => {
        res.redirect('/api-docs');
    }
);


// Logout
router.get('/logout', (req, res, next) => {

    req.logout((err) => {

        if (err) {
            return next(err);
        }

        req.session.destroy(() => {

            res.redirect(
                'https://github.com/logout'
            );

        });

    });

});

module.exports = router;