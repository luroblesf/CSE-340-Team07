const dotenv = require('dotenv');
dotenv.config();

const app = require('./app');

const mongodb = require('./data/database');


const PORT = process.env.PORT || 8080;


mongodb.initDb((err) => {

    if (err) {

        console.error(err);

    } else {

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    }

});