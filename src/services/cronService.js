const cron = require('node-cron');
const db = require('../config/db');
const { sendBirthdayEmail } = require('./emailService');

const initCronJob = () => {
    // Schedule for 7:00 AM every day
    cron.schedule('0 7 * * *', () => {
        console.log('Running daily birthday check...');
        
        const today = new Date();
        const month = String(today.getMonth() + 1).padStart(2, '0');
        const day = String(today.getDate()).padStart(2, '0');
        const searchDate = `--${month}-${day}`; // Format for partial date matching

        // Query users whose DOB month and day match today
        // We use strftime to extract MM-DD from the stored YYYY-MM-DD
        const query = `SELECT username, email FROM users WHERE strftime('%m-%d', dob) = ?`;

        db.all(query, [`${month}-${day}`], (err, rows) => {
            if (err) {
                console.error('Cron Database Error:', err);
                return;
            }
            
            rows.forEach(user => {
                sendBirthdayEmail(user);
            });
        });
    }, {
        scheduled: true,
        timezone: "UTC"
    });
};

module.exports = { initCronJob };