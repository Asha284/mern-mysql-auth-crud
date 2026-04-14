# MERN Stack Authentication & CRUD with MySQL

## 📌 Project Description

This is a full-stack MERN application with MySQL database that includes:

* User Authentication (Register, Login, Reset Password)
* Dashboard with full CRUD operations
* JWT-based authentication
* Responsive UI using Tailwind CSS

---

## 🛠️ Tech Stack

### Frontend

* React.js (Vite)
* Tailwind CSS
* Axios
* React Router

### Backend

* Node.js
* Express.js
* MySQL (mysql2)
* JWT Authentication
* bcryptjs

---

## 📂 Project Structure

mern-mysql-auth-crud/
│-- backend/
│-- frontend/
│-- database.sql
│-- README.md

---

## ⚙️ Backend Setup

```bash
cd backend
npm install
npm run dev
```

### Create `.env`

```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=mern_auth_db
JWT_SECRET=secret123
JWT_EXPIRE=7d
```

---

## ⚙️ Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

## 🗄️ Database Setup

```bash
mysql -u root -p < database.sql
```

---

## 🔑 API Endpoints

### Auth

* POST /api/auth/register
* POST /api/auth/login
* POST /api/auth/forgot-password
* POST /api/auth/reset-password
* GET /api/auth/me

### Items

* GET /api/items
* GET /api/items/:id
* POST /api/items
* PUT /api/items/:id
* DELETE /api/items/:id
* GET /api/items/stats

---

## 📸 Features

✔ User Authentication
✔ Dashboard with CRUD
✔ MySQL Database
✔ JWT Security
✔ Stats Cards

---

## 🚀 How to Run

1. Start backend → `npm run dev`
2. Start frontend → `npm run dev`
3. Open → http://localhost:5173

---

## 👩‍💻 Author

Harshitha
