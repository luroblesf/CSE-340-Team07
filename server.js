const express = require('express');

const app = express();
const PORT = process.env.PORT || 8080;

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Clinical Management API is running successfully!');
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});