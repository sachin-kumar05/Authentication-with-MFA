# Authentication System

A full-stack authentication application with multi-factor authentication (MFA) support using Time-based One-Time Passwords (TOTP).

## Features

- User registration and login
- JWT-based authentication
- Multi-factor authentication (MFA) with TOTP
- QR code generation for easy MFA setup
- Protected routes and user profiles
- Modern React frontend with Vite
- Express.js backend with MongoDB

## Tech Stack

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose ODM
- **JWT** for token-based authentication
- **bcryptjs** for password hashing
- **speakeasy** for TOTP generation and verification
- **qrcode** for QR code generation
- **CORS** for cross-origin requests

### Frontend
- **React 19** with modern hooks
- **Vite** for fast development and building
- **Axios** for HTTP requests
- **React Router** for client-side routing

## Installation

1. Clone the repository and navigate to the Authentication folder

### Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file in the backend directory with the following variables:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/auth_db
JWT_SECRET=your_super_secret_jwt_key_here
```

Start the backend server:
```bash
npm start
```

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

The frontend will be available at `http://localhost:5173`

## Usage

1. Ensure MongoDB is running locally or update `MONGODB_URI` to your database
2. Start the backend server (`npm start` in backend directory)
3. Start the frontend development server (`npm run dev` in frontend directory)
4. Open your browser to `http://localhost:5173`
5. Register a new account
6. Login with your credentials
7. Optionally enable MFA for enhanced security by scanning the QR code with an authenticator app

## API Endpoints

### Public Routes
- `POST /api/v1/auth/signup` - Register a new user
- `POST /api/v1/auth/login` - Login user
- `POST /api/v1/auth/verify-login-mfa` - Verify MFA code during login

### Protected Routes (require JWT token)
- `POST /api/v1/auth/enable-mfa` - Generate MFA secret and QR code
- `POST /api/v1/auth/verify-mfa` - Verify MFA code and enable MFA
- `GET /api/v1/auth/profile` - Get authenticated user profile

## Project Structure

```
Authentication/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── controllers/
│   │   │   └── auth.controller.js
│   │   ├── middlewares/
│   │   │   └── auth.middleware.js
│   │   ├── models/
│   │   │   └── user.model.js
│   │   └── routes/
│   │       └── auth.routes.js
│   ├── app.js
│   ├── index.js
│   └── package.json
└── frontend/
    ├── src/
    │   ├── api/
    │   │   └── axios.js
    │   ├── components/
    │   │   ├── Login.jsx
    │   │   ├── Signup.jsx
    │   │   ├── VerifyOtp.jsx
    │   │   └── WelcomePage.jsx
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── vite.config.js
    └── package.json
```

## Security Features

- Password hashing with bcryptjs
- JWT tokens for session management
- MFA support with TOTP for enhanced security
- Protected routes with middleware authentication
- CORS configuration for secure API access

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the ISC License.