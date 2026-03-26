const express = require('express');
const app = express();

const PORT = process.env.PORT || 5000;

app.get('/api', (req, res) => {
    res.send(`Hosted in ${PORT}`);
});

// IMPORTANT: 0.0.0.0
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Running on port ${PORT}`);
});