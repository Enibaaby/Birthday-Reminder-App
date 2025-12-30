// test-email.js
const { sendBirthdayEmail } = require('./src/services/emailService');
require('dotenv').config();

async function runTest() {
    console.log("--- Starting Mailer Test ---");
    console.log(`Using Email: ${process.env.EMAIL_USER}`);

    const testUser = {
        username: "Test Admin",
        email: process.env.EMAIL_USER // Sends the test to yourself
    };

    try {
        console.log("Attempting to send test email...");
        await sendBirthdayEmail(testUser);
        console.log("✅ SUCCESS: Email sent! Please check your inbox (and spam folder).");
    } catch (error) {
        console.error("❌ FAILED: Could not send email.");
        console.error("Error Details:", error.message);
        console.log("\nPossible Fixes:");
        console.log("1. Check if EMAIL_PASS is a 16-character App Password (not your login password).");
        console.log("2. Ensure 2-Step Verification is ON in your Google Account.");
    }
}

runTest();