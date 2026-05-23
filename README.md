# Banking API

A fintech banking backend built with Node.js, Express.js, MongoDB, JWT Authentication, and NIBSS by Phoenix API integration.

---

# Features

- User Registration
- User Login Authentication
- JWT Protected Routes
- Bank Account Creation
- Fund Transfers
- Transaction History
- Strict Data Privacy
- Balance Validation
- MongoDB Transactions
- NIBSS by Phoenix API Integration
- Fallback Mock Service for Failed NIBSS Requests

---

# Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs
- Axios

---

# Project Structure

```txt
banking-api/
│
├── controllers/
├── middleware/
├── models/
├── routes/
├── services/
├── .env
├── .gitignore
├── package.json
├── README.md
├── server.js
```

---

# Installation

Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/banking-api.git
```

Move into project folder:

```bash
cd banking-api
```

Install dependencies:

```bash
npm install
```

---

# Environment Variables

Create a `.env` file in the root folder:

```env
MONGO_URI=your_mongodb_uri

JWT_SECRET=your_jwt_secret

PORT=5000

NIBSS_BASE_URL=https://nibssbyphoenix.onrender.com

NIBSS_API_KEY=test_key

NIBSS_API_SECRET=test_secret
```

---

# Run Project

Development mode:

```bash
npm run dev
```

Production mode:

```bash
node server.js
```

---

# API Endpoints

## Authentication

### Register User

```http
POST /api/auth/register
```

### Login User

```http
POST /api/auth/login
```

---

## Accounts

### Get Logged In User Account

```http
GET /api/accounts/me
```

### Fund Account (Testing)

```http
POST /api/accounts/fund
```

---

## Transactions

### Transfer Funds

```http
POST /api/transactions/transfer
```

### Get Transaction History

```http
GET /api/transactions/me
```

---

# Example Request Bodies

## Register

```json
{
   "name": "John Doe",
   "email": "john@gmail.com",
   "password": "123456",
   "bvn": "10840712847",
   "dob": "2005-04-04"
}
```

---

## Login

```json
{
   "email": "john@gmail.com",
   "password": "123456"
}
```

---

## Fund Account

```json
{
   "accountNumber": "1234567890",
   "amount": 100000
}
```

---

## Transfer

```json
{
   "fromAccountNumber": "1234567890",
   "toAccountNumber": "0987654321",
   "amount": 5000
}
```

---

# Authentication

Protected routes require a JWT token.

Example:

```http
Authorization: Bearer YOUR_TOKEN
```

---

# Transaction Privacy

This application enforces strict data privacy:

- Users can only access their own transactions
- Users cannot access another customer's account data
- JWT authentication protects all sensitive routes

---

# NIBSS Integration

Integrated with NIBSS by Phoenix sandbox APIs.

Features integrated:

- Account Creation
- Transfers
- Name Enquiry
- Authentication

---

# Important Note About NIBSS Sandbox

The NIBSS by Phoenix sandbox occasionally returns HTTP 500 errors during onboarding and authentication requests.

To ensure uninterrupted development and testing, a fallback mock service layer was implemented inside:

```txt
services/nibssService.js
```

This allows the application to continue functioning normally even when the external sandbox service is unavailable.

---

# Testing

The API was tested using:

- Postman
- MongoDB Compass

---

# Future Improvements

- Email Notifications
- Transaction Reversals
- Rate Limiting
- Role-Based Access Control
- Docker Deployment
- CI/CD Integration

---

# Author
CHIDUMEBI BELONWU

---

# License

MIT
