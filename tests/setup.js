require('dotenv').config();

const mongodb = require('../data/database');


beforeAll(async () => {

    await new Promise((resolve, reject) => {

        mongodb.initDb((err) => {

            if (err) {
                reject(err);
            } else {
                resolve();
            }

        });

    });

});