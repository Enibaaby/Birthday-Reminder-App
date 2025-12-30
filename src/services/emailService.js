const transporter = require('../config/mailer');

const sendBirthdayEmail = async (user) => {
    const mailOptions = {
        from: `"Birthday Bot" <${process.env.EMAIL_USER}>`,
        to: user.email,
        subject: `Happy Birthday, ${user.username}!`,
        html: `
            <div style="font-family: Arial, sans-serif; text-align: center;">
                <h1>🎂 Happy Birthday, ${user.username}! 🎂</h1>
                <p>We hope you have a fantastic day filled with joy and celebration.</p>
                <p>Best regards,<br>The Team</p>
            </div>
        `
    };

    try {
        await transporter.sendMail(mailOptions);
        console.log(`Email sent to unique user: ${user.email}`);
    } catch (error) {
        console.error(`Error sending to ${user.email}:`, error);
    }
};

module.exports = { sendBirthdayEmail };