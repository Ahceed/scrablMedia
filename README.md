# Scrabl - Landing Page & Auth System

Real email verification system with OTP (One-Time Password) flow.

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Run the Backend Server
```bash
npm start
```

The backend will start on `http://localhost:5000`

You'll see:
```
🚀 Scrabl Backend running on http://localhost:5000
📝 For demo: OTP codes will be logged to console
```

### 3. Open the Launch Landing Page
With the backend running, open `waitlist.html` in your browser or start a local web server:
```bash
# Python 3
python -m http.server 8000

# Or Node.js
npx http-server
```

Then visit: `http://localhost:8000/waitlist.html`

> If you want to preview the main marketing home page instead, open `index.html`.

## 📋 How It Works

### Signup Flow
1. User fills in: Name, Email, Password
2. Frontend sends to `POST /api/auth/signup`
3. Backend generates 6-digit OTP and logs it to console (for demo)
4. Frontend shows verification screen
5. User enters OTP
6. Frontend sends to `POST /api/auth/verify`
7. Backend validates and creates account

### Key Features
- ✅ Email validation
- ✅ Password strength check (min 8 characters)
- ✅ OTP generation & verification
- ✅ OTP expiration (10 minutes)
- ✅ Resend OTP with 60-second cooldown
- ✅ Error messages & loading states
- ✅ Auto-focus OTP input boxes
- ✅ All data in memory (demo mode)

## 🔌 API Endpoints

### POST /api/auth/signup
Send credentials and receive OTP
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securepass123"
}
```

### POST /api/auth/verify
Verify email with OTP code
```json
{
  "email": "john@example.com",
  "otp": "123456"
}
```

### POST /api/auth/resend
Request new OTP code
```json
{
  "email": "john@example.com"
}
```

### GET /api/health
Check backend status

## 🧪 Testing

### Demo OTP Codes
When you sign up, watch the **terminal/console** where you ran `npm start`. The OTP will be logged there:

```
✉️  EMAIL SENT TO: test@example.com
🔐 OTP CODE: 123456
⏱️  Valid for 10 minutes
```

Copy that code and paste it into the verification screen.

## 📧 Production Email Setup

The backend supports real email delivery via SendGrid or any SMTP provider.

1. Copy `.env.example` to `.env`.
2. Add either a SendGrid key or SMTP settings.

### SendGrid example
```bash
SENDGRID_API_KEY=your_sendgrid_api_key_here
FROM_EMAIL="Scrabl <no-reply@scrabl.ai>"
WAITLIST_NOTIFICATION_EMAIL=team@scrabl.ai
```

### Resend example
```bash
RESEND_API_KEY=your_resend_api_key_here
FROM_EMAIL="Scrabl <no-reply@scrabl.ai>"
WAITLIST_NOTIFICATION_EMAIL=team@scrabl.ai
```

### SMTP example
```bash
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@example.com
SMTP_PASS=your_email_password_or_app_password
SMTP_SECURE=false
FROM_EMAIL="Scrabl <no-reply@scrabl.ai>"
WAITLIST_NOTIFICATION_EMAIL=team@scrabl.ai
```

> If you are using Gmail, use an app password and/or enable SMTP access for the account. Invalid SMTP credentials will disable email sending but the backend will still run.

The server will send a welcome email to new waitlist signups and notify your operations email when a new lead arrives.

## 🛠️ Tech Stack

**Frontend:**
- HTML5 + CSS3
- Vanilla JavaScript
- Lucide Icons
- Canvas-based bubble animation

**Backend:**
- Node.js + Express
- CORS enabled
- JSON request/response

## 📝 Project Files

```
scrabl-Landing/
├── index.html          (Landing page)
├── auth.html           (Sign-up & verification)
├── style.css           (Landing page styles)
├── script.js           (Landing page scripts)
├── server.js           (Backend API)
├── package.json        (Dependencies)
├── .env                (Environment config)
├── .gitignore          (Git ignore rules)
└── README.md           (This file)
```

## 👨‍💻 Built by Scrabl Team
Real creator tools for real results. 🚀
