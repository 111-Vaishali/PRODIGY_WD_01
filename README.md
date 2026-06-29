# MERN Authentication System

A secure user authentication system built using the MERN Stack (MongoDB, Express.js, React.js, Node.js). The application provides user registration, login, JWT authentication, password encryption using bcrypt, and protected routes.

---

## 📌 Features

### Authentication
- User Registration
- User Login
- JWT Authentication
- Password Hashing using bcrypt
- Protected Routes
- User Logout

### Validation
- Required Field Validation
- Email Validation
- Password Validation
- Duplicate Email Check

### Security
- Password Encryption
- JWT Token Verification
- Authentication Middleware
- Protected APIs

---

## 🛠️ Tech Stack

### Frontend
- React.js
- React Router DOM
- Axios
- CSS

### Backend
- Node.js
- Express.js

### Database
- MongoDB Atlas
- Mongoose

### Authentication
- JWT (JSON Web Token)
- bcrypt.js

---

## 📊 User Schema

| Field | Type |
|--------|------|
| Name | String |
| Email | String |
| Password | String (Hashed) |
| Created At | Date |

---

## 🔐 Authentication Flow

```
User enters Email & Password
        │
        ▼
Backend finds user
        │
        ▼
bcrypt compares password
        │
        ▼
If correct:
JWT Token Generated
        │
        ▼
Token sent to Frontend
        │
        ▼
Stored in LocalStorage
        │
        ▼
Frontend sends token in Authorization Header
        │
        ▼
Backend verifies JWT
        │
        ▼
Protected Route Access Granted
```

---

## 🚀 REST APIs

### Authentication APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register User |
| POST | /api/auth/login | Login User |
| GET | /api/auth/profile | Get Logged-in User |
| POST | /api/auth/logout | Logout User |

---

## 🔒 Security Features

- Password Hashing using bcrypt
- JWT Authentication
- Protected Routes
- Input Validation
- Secure API Access
- Authentication Middleware

---

## 📦 Dependencies

### Backend

- Express.js
- Mongoose
- bcryptjs
- jsonwebtoken
- dotenv
- cors
- nodemon

### Frontend

- React.js
- React Router DOM
- Axios

---

## 🔑 Login Process

```
User enters Email & Password
        │
        ▼
Backend verifies Email
        │
        ▼
bcrypt compares Password
        │
        ▼
If Password is Correct
        │
        ▼
JWT Token Generated
        │
        ▼
Frontend stores Token in LocalStorage
        │
        ▼
Token sent with every API request
```

## 📈 Future Enhancements

- Forgot Password
- Reset Password via Email
- Email Verification
- Refresh Tokens
- Google Login
- GitHub Login
- Two-Factor Authentication (2FA)

---

## 🎯 Learning Outcomes

This project helped in understanding:

- MERN Stack Development
- REST API Development
- MongoDB with Mongoose
- JWT Authentication
- Password Hashing using bcrypt
- Authentication Middleware
- React Routing
- API Integration using Axios
- Protected Routes
- User Authentication Flow

---

## 👨‍💻 Author

**Vaishali Sunepwar**

GitHub: https://github.com/111-Vaishali

---

## 📄 License

This project is created for educational and learning purposes.
