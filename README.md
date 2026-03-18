# 🛠️ ByteFix - Laptop Service Management System

A full-stack MERN application for managing laptop repair services with a User portal and an Admin dashboard.

## 🚀 Features

### User Portal
- 🔐 JWT Authentication (Register, Login)
- 🖥️ Book Service Requests (Laptop details, Issue description)
- 📸 Upload issue photos (upaled to local storage)
- 📊 Track service request status with a visual progress bar
- 📧 Get Email Notifications upon booking and status updates
- 🎨 Modern, responsive UI with Glassmorphism & Framer Motion animations

### Admin Dashboard
- 🛡️ Secure Admin Login
- 📈 Dashboard with Recharts (Statistics, Monthly revenue, Issue type breakdown)
- 📋 Manage Service Requests (Update status, add costs, modify priority, add notes)
- 👥 Manage Users (View users, Deactivate/Activate accounts)

---

## 🧱 Tech Stack
- **Frontend & Admin**: React.js, Vite, Tailwind CSS (v3), Framer Motion, Axios, React Router, Recharts
- **Backend**: Node.js, Express.js, MongoDB, Mongoose
- **Auth & Security**: JWT (JSON Web Tokens), bcryptjs, Helmet, CORS
- **File Uploads**: Multer
- **Emails**: Nodemailer

---

## 📂 Project Structure

```text
BYTEFIX/
├── backend/          # Node.js + Express API
│   ├── controllers/  # Route logic
│   ├── middleware/   # Auth and upload middleware
│   ├── models/       # Mongoose Schemas
│   ├── routes/       # API endpoints
│   ├── uploads/      # Uploaded images storage
│   ├── utils/        # Helpers (Email config)
│   ├── server.js     # Entry point
│   └── .env          # Environment variables
│
├── frontend/         # React User App
│   ├── src/
│   │   ├── api/      # Axios instance
│   │   ├── components/# Navbar, Footer
│   │   ├── context/  # Auth Context
│   │   ├── pages/    # Home, Login, Book Service, etc.
│   │   ├── App.jsx   # Routing
│   │   └── index.css # Global styles & Tailwind
│   └── .env          # API URL
│
└── admin/            # React Admin Panel
    ├── src/
    │   ├── api/      # Axios
    │   ├── components/# Sidebar, Header Layout
    │   ├── context/  # Admin Auth
    │   ├── pages/    # Dashboard, Users, Services
    │   ├── App.jsx   # Admin Routing
    │   └── index.css # Tailwind
    └── .env          # API URL
```

---

## ⚙️ Local Setup Instructions

### 1. Prerequisites
- [Node.js](https://nodejs.org/) installed
- [MongoDB](https://www.mongodb.com/try/download/community) installed and running locally on port `27017`

### 2. Backend Setup
```bash
cd backend
npm install
```
- Open `backend/.env` and configure your credentials (especially `EMAIL_USER` and `EMAIL_PASS` - use a Gmail App Password).
- Start the server:
```bash
npm run dev
```

> **Note:** The server will automatically create an admin user on the first run (`admin@bytefix.com` / `Admin@123`).

### 3. Frontend (User) Setup
```bash
cd frontend
npm install
npm run dev
```
- The app will run on `http://localhost:5173`

### 4. Admin Panel Setup
```bash
cd admin
npm install
npm run dev
```
- The admin dashboard will run on `http://localhost:5174` (or next available Vite port). Login with the default credentials mentioned above.

---

## 🚢 Deployment Guide

### Database
- Use **MongoDB Atlas** for a free cloud database.
- Replace the `MONGO_URI` in your backend `.env` with the connection string.

### Backend Deployment (Render / Railway)
1. Push your code to GitHub.
2. Link the repository to Render/Railway.
3. Set root directory to `backend`.
4. Add all environment variables from your `.env` to the host dashboard.
5. Build Command: `npm install`
6. Start Command: `npm start` (or `node server.js`)
7. **Important**: Since Multer uses local disk storage in this project, uploaded images will be lost whenever Render container restarts. For production, switch Multer to use **Cloudinary** or **AWS S3**.

### Frontend & Admin Deployment (Vercel / Netlify)
1. In `frontend/.env` and `admin/.env`, change `VITE_API_URL` to your deployed backend URL.
2. Push your code to GitHub.
3. On Vercel:
   - Create a project for the `frontend` directory.
   - Framework preset: Vite.
   - Add the `VITE_API_URL` env variable.
   - Click Deploy.
4. Repeat the same separate process for the `admin` directory.

---
*Built with ❤️ for ByteFix.*
# Byte-fix-Laptop-Service-Management
