# 🏥 Doctor Appointment Management System (MERN)

A **full-stack Doctor Appointment Management System** built using the **MERN stack** (MongoDB, Express, React, Node.js).  
The system supports **role-based access** for **Admin**, **Doctor**, and **User (Patient)** with dashboards, appointment handling, and profile management.

---

## 🚀 Features

### 👤 Authentication & Authorization
- User registration & login (JWT based)
- Role-based access control (Admin / Doctor / User)
- Secure protected routes

---

### 🧑‍⚕️ Doctor Features
- Doctor dashboard
  - Total appointments
  - Total unique patients
- View assigned appointments
- Update appointment status (Accept / Reject / Complete)
- Manage profile with image upload

---

### 👨‍💼 Admin Features
- Admin dashboard
- View all users
- View all doctors
- Doctor application approval / rejection
- View all appointments with:
  - Doctor name
  - Patient name
  - Status
  - Date & time

---

### 👨‍👩‍👧 User (Patient) Features
- User dashboard
- Browse doctors (specialist, fees)
- Book appointments
- View appointment history
- Update profile & profile image

---

### 📅 Appointment Management
- Create appointments
- Update appointments (user)
- Status update by doctor
- Admin view of all appointments
- Prevent unauthorized updates

---

### 🖼️ Profile Management
- Upload profile image (Multer)
- Update profile details
- Automatically deletes old profile image on update

---

## 🛠️ Tech Stack

### Frontend
- React
- React Router
- Axios
- React Bootstrap
- React Toastify

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Multer (file uploads)

---

## ⚙️ Environment Variables

Create a `.env` file in the **backend** folder:

```env
PORT=7008
DB_URL=your_mongodb_connection_string
SECRET_KEY=your_jwt_secret_key
JWT_EXPIRES_IN=1d
BASE_URL=http://localhost:7008/
