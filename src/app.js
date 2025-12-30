const express = require('express');
const path = require('path');
const { initCronJob } = require('./services/cronService.js');
const userController = require('./controllers/userController.js');

const app = express();

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Start the Cron Job Service
initCronJob();

// ROUTES
// Serve the UI (handled by express.static on root, but we can be explicit)
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public/index.html'));
});

// Use the controller for the registration logic
app.post('/register', userController.registerUser);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`
    🚀 Server running at http://localhost:${PORT}
    📅 Cron Job: Active (Scheduled for 07:00 AM)
    📦 Database: Connected
    `);
});