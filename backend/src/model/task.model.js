import db from "../config/db.js";

// If DB credentials are missing or unavailable, fall back to an in-memory mock
console.log('DB config:', { host: !!process.env.DB_HOST, user: !!process.env.DB_USER });
const useMock = !process.env.DB_HOST || !process.env.DB_USER;

const mockData = [
  { id: 1, title: "Sample task", description: "This is a sample", status: "OPEN", priority: "MEDIUM", owner: "", assignee: "", start_date: null, end_date: null }
];

// Define placeholders for implementations, assign based on environment
let getAllTasks, createTask, updateTaskStatus, getTaskById, updateTask, deleteTask;

if (useMock) {
  console.warn("DB credentials not set, using in-memory mock data for tasks");

  getAllTasks = async () => {
    return mockData;
  };

  createTask = async (task) => {
    const id = Date.now();
    const rec = {
      id,
      title: task.title || "",
      description: task.description || "",
      status: task.status || "OPEN",
      priority: task.priority || "LOW",
      owner: task.owner || "",
      assignee: task.assignee || "",
      // Accept either camelCase or snake_case date fields
      start_date: task.start_date ?? task.startDate ?? null,
      end_date: task.end_date ?? task.endDate ?? null
    };
    mockData.push(rec);
    return id;
  };

  updateTaskStatus = async (id, status) => {
    const idx = mockData.findIndex(t => t.id == id);
    if (idx !== -1) mockData[idx].status = status;
  };

  getTaskById = async (id) => {
    const rec = mockData.find(t => t.id == id);
    return rec || null;
  };

  updateTask = async (id, updates) => {
    const idx = mockData.findIndex(t => t.id == id);
    if (idx === -1) return false;

    const existing = mockData[idx];
    const updated = {
      ...existing,
      title: updates.title ?? existing.title,
      description: updates.description ?? existing.description,
      priority: updates.priority ?? existing.priority,
      owner: updates.owner ?? existing.owner,
      assignee: updates.assignee ?? existing.assignee,
      // Accept either camelCase or snake_case date fields
      start_date: updates.start_date ?? updates.startDate ?? existing.start_date,
      end_date: updates.end_date ?? updates.endDate ?? existing.end_date,
      // Allow status to be updated via the general update endpoint
      status: updates.status ?? existing.status
    };
    mockData[idx] = updated;
    return true;
  };

  deleteTask = async (id) => {
    const idx = mockData.findIndex(t => t.id == id);
    if (idx !== -1) mockData.splice(idx, 1);
  };

} else {
  getAllTasks = async () => {
    const [rows] = await db.query("SELECT * FROM tasks");
    return rows;
  };

  createTask = async (task) => {
    const {
      title,
      description,
      status,
      priority,
      owner,
      assignee,
      startDate,
      endDate,
      start_date,
      end_date
    } = task;

    // Accept either camelCase or snake_case date fields
    const sDate = startDate ?? start_date ?? null;
    const eDate = endDate ?? end_date ?? null;

    const [result] = await db.query(
      `INSERT INTO tasks 
       (title, description, status, priority, owner, assignee, start_date, end_date)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [title, description, status, priority, owner, assignee, sDate, eDate]
    );

    return result.insertId;
  };

  updateTaskStatus = async (id, status) => {
    await db.query(
      "UPDATE tasks SET status = ? WHERE id = ?",
      [status, id]
    );
  };

  getTaskById = async (id) => {
    const [rows] = await db.query("SELECT * FROM tasks WHERE id = ?", [id]);
    return rows && rows.length ? rows[0] : null;
  };

  updateTask = async (id, updates) => {
    // Ensure we don't overwrite existing fields with undefined; fetch current record
    const existing = await getTaskById(id);
    if (!existing) return false;

    const {
      title,
      description,
      priority,
      owner,
      assignee,
      startDate,
      start_date,
      endDate,
      end_date,
      status
    } = updates;

    const newTitle = title ?? existing.title;
    const newDescription = description ?? existing.description;
    const newPriority = priority ?? existing.priority;
    const newOwner = owner ?? existing.owner;
    const newAssignee = assignee ?? existing.assignee;
    const sDate = startDate ?? start_date ?? existing.start_date;
    const eDate = endDate ?? end_date ?? existing.end_date;
    const newStatus = status ?? existing.status;

    await db.query(
      `UPDATE tasks SET title = ?, description = ?, priority = ?, owner = ?, assignee = ?, start_date = ?, end_date = ?, status = ? WHERE id = ?`,
      [newTitle, newDescription, newPriority, newOwner, newAssignee, sDate, eDate, newStatus, id]
    );

    return true;
  };

  deleteTask = async (id) => {
    await db.query("DELETE FROM tasks WHERE id = ?", [id]);
  };
}

export { getAllTasks, createTask, updateTaskStatus, getTaskById, updateTask, deleteTask };

