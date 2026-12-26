// Import express
const express = require('express');

// Create an express application
const app = express();

// Set the port number
const port = 3000;

// Home endpoint
app.get('/home', (req, res) => {
    res.send('Welcome to the home page');
});

// Contact us endpoint
app.get('/contact-us', (req, res) => {
    res.send('Contact us');
});

// About endpoint
app.get('/about', (req, res) => {
    res.send('about us');
});

// Start the server
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
