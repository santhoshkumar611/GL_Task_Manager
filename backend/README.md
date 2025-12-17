# GL Task Manager – Backend

Backend API for **GL Task Manager** built using **Node.js, Express.js, and MySQL**.  
This service handles task creation, updates, deletion, and status changes.

---

## 🛠 Tech Stack

- Node.js
- Express.js
- MySQL
- mysql2
- dotenv
- nodemon
- CORS

---

## 📁 Folder Structure

```

backend/
│
├── src/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   └── task.controller.js
│   │
│   ├── routes/
│   │   └── task.routes.js
│   │
│   └── server.js
│
├── .env
├── package.json
└── README.md

````

---

## ⚙️ Environment Variables

Create a `.env` file in the backend root directory:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=task_manager_db
````

---

## 🗄️ MySQL Database Setup

### Create Database

```sql
CREATE DATABASE task_manager_db;
USE task_manager_db;
```

### Create Tasks Table

```sql
CREATE TABLE tasks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  status ENUM('OPEN','IN_PROGRESS','IN_REVIEW','ON_HOLD') DEFAULT 'OPEN',
  priority ENUM('LOW','MEDIUM','HIGH') DEFAULT 'MEDIUM',
  owner VARCHAR(100),
  assignee VARCHAR(100),
  start_date DATE,
  end_date DATE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

---

## 📦 Install Dependencies

```bash
npm install
```

---

## ▶️ Run Backend Server

### Development Mode

```bash
npm run dev
```

Expected output:

```text
🚀 Backend running on http://localhost:5000
```

---

## 🔗 API Endpoints

Base URL:

```
http://localhost:5000/api/tasks
```

### Get All Tasks

```
GET /api/tasks
```

### Get Task by ID

```
GET /api/tasks/:id
```

### Create Task

```
POST /api/tasks
```

Body:

```json
{
  "title": "Task title",
  "description": "Task description",
  "priority": "MEDIUM",
  "owner": "Admin",
  "assignee": "User",
  "startDate": "2025-02-10",
  "endDate": "2025-02-15"
}
```

### Update Task

```
PUT /api/tasks/:id
```

### Update Task Status

```
PATCH /api/tasks/:id/status
```

Body:

```json
{
  "status": "IN_PROGRESS"
}
```

### Delete Task

```
DELETE /api/tasks/:id
```

---

## 🔐 CORS

CORS is enabled so frontend (Vite/React) can access APIs.

---

## 🧯 Common Issues

### Port Already in Use

```bash
npx kill-port 5000
```

### MySQL Access Denied

* Check `.env` credentials
* Ensure MySQL service is running
* Verify database name

---

## 👨‍💻 Author

**Santhosh Kumar**
Full Stack Developer

---

## 📄 License

For learning and internal use only.

