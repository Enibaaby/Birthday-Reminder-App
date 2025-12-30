const db = require('../config/db');

/**
 * Handles the registration of a new user
 */
const registerUser = (req, res) => {
    const { username, email, dob } = req.body;

    // Basic validation check (as per specific requirements)
    if (!username || !email || !dob) {
        return res.status(400).send('Missing required fields.');
    }

    const query = `INSERT INTO users (username, email, dob) VALUES (?, ?, ?)`;
    
    db.run(query, [username, email, dob], function(err) {
        if (err) {
            // Requirement: Ensure emails are unique (handled by DB constraint)
            if (err.message.includes('UNIQUE')) {
                return res.status(400).send(`
                    <div style="text-align:center; margin-top:50px; font-family:sans-serif;">
                        <h2 style="color:red;">Email already registered.</h2>
                        <p>We need unique emails to ensure correct delivery.</p>
                        <a href="/">Go back</a>
                    </div>
                `);
            }
            return res.status(500).send('Internal Database Error.');
        }

        // Professional success response
        res.send(`
            <div style="text-align:center; margin-top:50px; font-family:sans-serif;">
                <h2 style="color:indigo;">Registration Successful!</h2>
                <p>Welcome, ${username}. We have saved your birthday: ${dob}</p>
                <a href="/" style="color:blue;">Register another person</a>
            </div>
        `);
    });
};

module.exports = {
    registerUser
};