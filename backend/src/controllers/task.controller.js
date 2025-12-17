import db from "../config/db.js";
import { getAllTasks as modelGetAllTasks, createTask as modelCreateTask, updateTaskStatus as modelUpdateTaskStatus, getTaskById as modelGetTaskById, updateTask as modelUpdateTask, deleteTask as modelDeleteTask } from "../model/task.model.js";

/* ===================== GET ALL TASKS ===================== */
export const getAllTasks = async (req, res) => {
  try {
    const rows = await modelGetAllTasks();
    res.json(rows);
  } catch (err) {
    console.error("Error fetching tasks:", err);
    res.status(500).json({ message: "Failed to fetch tasks" });
  }
};

/* ===================== GET TASK BY ID ========w============ */
export const getTaskById = async (req, res) => {
  try {
    const { id } = req.params;
    const task = await modelGetTaskById(id);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json(task);
  } catch (err) {
    console.error("Error fetching task by id:", err);
    res.status(500).json({ message: "Failed to fetch task" });
  }
};

/* ===================== CREATE TASK ===================== */
export const createTask = async (req, res) => {
  try {
    const id = await modelCreateTask(req.body);
    res.status(201).json({ id });
  } catch (err) {
    console.error("Error creating task:", err);
    res.status(500).json({ message: "Failed to create task" });
  }
};

/* ===================== UPDATE STATUS ===================== */
export const updateTaskStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    await modelUpdateTaskStatus(id, status);

    res.json({ message: "Status updated" });
  } catch (err) {
    console.error("Error updating status:", err);
    res.status(500).json({ message: "Failed to update status" });
  }
};

/* ===================== UPDATE TASK (EDIT) ===================== */
export const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const ok = await modelUpdateTask(id, req.body);
    if (!ok) return res.status(404).json({ message: "Task not found" });

    // Return the updated task for convenience
    const updated = await modelGetTaskById(id);
    res.json(updated);
  } catch (err) {
    console.error("Error updating task:", err);
    res.status(500).json({ message: "Failed to update task" });
  }
};

/* ===================== DELETE TASK ===================== */
export const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    await modelDeleteTask(id);
    res.json({ message: "Task deleted" });
  } catch (err) {
    console.error("Error deleting task:", err);
    res.status(500).json({ message: "Failed to delete task" });
  }
};

/* ===================== BACKWARD COMPAT ===================== */
export const getTasks = getAllTasks;
