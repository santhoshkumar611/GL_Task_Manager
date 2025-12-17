# GL Task Manager – Frontend

A modern **Task Management UI** built with **React + Vite**, featuring a Kanban-style board, task drawer, real-time updates, and backend integration with Node.js & MySQL.

---

## 🚀 Tech Stack

- **React 18**
- **Vite**
- **JavaScript (ES6+)**
- **Lucide Icons**
- **CSS (Custom UI, no framework)**
- **REST API Integration**

---

## ✨ Features

- Kanban Board (Open / In Progress / In Review / On Hold)
- Add Task Modal
- Task Info Drawer (Right-side panel)
- Edit Task Details
- Delete Task
- Update Task Status (Instant UI update)
- Backend-connected (Node.js + Express + MySQL)
- Sticky Top Navigation Bar
- Clean, pixel-perfect UI

---

## 📂 Project Structure

```text
src/
│
├── components/
│   ├── board/
│   │   ├── TaskBoard.jsx
│   │   ├── TaskColumn.jsx
│   │   └── TaskCard.jsx
│   │
│   ├── modal/
│   │   └── AddTaskModal.jsx
│   │
│   ├── tasks/
│   │   └── TaskInfoDrawer.jsx
│   │
│   ├── common/
│   │   └── Modal.jsx
│   │
│   └── navbar/
│       └── TopNavbar.jsx
│
├── hooks/
│   └── useTasks.js
│
├── services/
│   └── taskService.js
│
├── pages/
│   └── Dashboard.jsx
│
├── App.jsx
├── main.jsx
└── styles.css
````

---

## 🔧 Prerequisites

* **Node.js** (v18 or higher recommended)
* **See backend running first**

  * Backend API must be available at:

    ```
    http://localhost:5000
    ```

---

## ▶️ How to Run the Frontend

### 1️⃣ Install Dependencies

```bash
npm install
```

### 2️⃣ Start Development Server

```bash
npm run dev
```

### 3️⃣ Open in Browser

```text
http://localhost:5173
```

---

## 🔗 Backend Integration

The frontend communicates with the backend using REST APIs:

```text
GET    /api/tasks
POST   /api/tasks
GET    /api/tasks/:id
PUT    /api/tasks/:id
PATCH  /api/tasks/:id/status
DELETE /api/tasks/:id
```

API configuration file:

```text
src/services/taskService.js
```

---

## 🧠 State Management

* Uses **React Hooks**
* `useTasks` custom hook handles:

  * Fetching tasks
  * Updating status
  * Reloading board
  * Instant UI sync

---

## 🎨 UI Highlights

* Sticky top navigation
* Hover animations
* Right-side sliding drawer
* Inline icon + text menus
* Fully custom CSS (no Tailwind / Bootstrap)

---

## 🛠 Common Issues

### ❌ Backend not running

If tasks do not load:

```text
Make sure backend is running on http://localhost:5000
```

### ❌ CORS error

Ensure backend has CORS enabled:

```js
app.use(cors());
```

---

## 📌 Future Enhancements

* Authentication (Login / Roles)
* Comments & attachments
* Activity history
* Mobile responsive board

---

## 👨‍💻 Author

**Santhosh Kumar**
Frontend & Full Stack Developer

---

## 📄 License

This project is done by Santhosh Kumar S.

