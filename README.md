# 🎂 Birthday Reminder App

## Overview

As our business grows, we have transitioned from manual Excel sheet tracking to this automated solution. This application collects customer birthdays via a modern UI and automatically sends personalized well-wishes via email every morning.

## ✨ Features

- **Modern UI**: Responsive, Tailwind CSS-powered interface to collect usernames, emails, and dates of birth
- **Automated Cron Job**: Runs daily at **7:00 AM** to check for birthday celebrants
- **Email Delivery**: Uses Nodemailer (Gmail SMTP) to send personalized well-wishes
- **Data Integrity**: Unique email constraint prevents duplicate registrations

## 🛠️ Technology Stack

- **Framework**: Express JS (Node.js)
- **Database**: SQLite3 (File-based, no setup required)
- **Scheduling**: Node-cron
- **Mailing**: Nodemailer
- **Styling**: Tailwind CSS

## 📁 Project Structure

```
birthday-reminder/
├── src/
│   ├── config/          # Database and Mailer configurations
│   ├── controllers/     # Route logic (Registration handling)
│   ├── services/        # Cron jobs and Email sending logic
│   ├── public/          # Frontend UI (HTML/Tailwind)
│   └── app.js           # Main entry point
├── .env                 # Environment credentials (Git ignored)
├── test-email.js        # Manual email test script
└── birthdays.db         # SQLite database (Auto-generated)
```

## 🚀 Quick Start

### Prerequisites

- Node.js installed
- Gmail account with 2-Step Verification enabled
- Gmail App Password (required for security)

### Installation

1. Clone or download this repository
2. Open terminal in the project folder
3. Install dependencies:

    ```bash
    npm install
    ```

### Environment Configuration

Create a `.env` file in the root directory:

```env
EMAIL_USER=your-gmail@gmail.com
EMAIL_PASS=your-16-character-app-password
```

### Running the App

```bash
npm start
```

The app will be available at `http://localhost:3000`

## 🧪 Testing

### Instant Email Test

Verify Gmail credentials and Nodemailer setup:

```bash
node test-email.js
```

### Manual Birthday Test

1. Start the app: `npm start`
2. Open `http://localhost:3000`
3. Register with your email and set DOB to today
4. To trigger immediately (without waiting for 7:00 AM):
   - Edit `src/services/cronService.js`
   - Change `'0 7 * * *'` to `'* * * * *'` (runs every minute)
   - Restart the server

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Serves registration UI |
| POST | `/register` | Validates and saves user to database |

## ✅ Verification Checklist

- [x] Modular codebase with separation of concerns
- [x] Cron job configured for daily 7 AM execution
- [x] Unique email constraint enforced
- [x] Modern Tailwind UI
- [x] Node.js with Express JS framework