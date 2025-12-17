import Modal from "../common/Modal";
import { useEffect, useState } from "react";
import {
  updateTaskStatus,
  updateTask,
  deleteTask,
} from "../../services/taskService";

export default function TaskInfoModal({ task, onClose }) {
  const [activeTab, setActiveTab] = useState("comment");

  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "OPEN",
    owner: "",
    assignee: "",
    startDate: "",
    endDate: "",
    priority: "MEDIUM",
  });

  /* Load task into local state */
  useEffect(() => {
    if (task) {
      setForm({
        title: task.title || "",
        description: task.description || "",
        status: task.status || "OPEN",
        owner: task.owner || "",
        assignee: task.assignee || "",
        startDate: task.start_date?.slice(0, 10) || "",
        endDate: task.end_date?.slice(0, 10) || "",
        priority: task.priority || "MEDIUM",
      });
    }
  }, [task]);

  /* Status update (instant) */
  async function handleStatusChange(e) {
  const newStatus = e.target.value;
  setForm({ ...form, status: newStatus });
  await updateTask(task.id, { status: newStatus });
}


  /* Save full task edit */
  async function handleSave() {
    await updateTask(task.id, {
      title: form.title,
      description: form.description,
      owner: form.owner,
      assignee: form.assignee,
      startDate: form.startDate,
      endDate: form.endDate,
      priority: form.priority,
    });

    // Notify board to refresh
    window.dispatchEvent(new CustomEvent("tasks:changed"));

    alert("Task updated successfully");
  }

  /* Delete task */
  async function handleDelete() {
    if (!window.confirm("Delete this task?")) return;
    await deleteTask(task.id);
    // Notify board to refresh and close the modal
    window.dispatchEvent(new CustomEvent("tasks:changed"));
    onClose();
  }

  return (
    <Modal onClose={onClose}>
      {/* ===== HEADER ===== */}
      <div className="modal-header">
        <h3>{form.title}</h3>
        <button className="close-btn" onClick={onClose}>
          ×
        </button>
      </div>

      {/* ===== BADGES ===== */}
      <div className="badges">
        <span className="badge green">{form.status}</span>
        <span className="badge red">Task ID: {task.id}</span>
        <span className="badge blue">Project</span>
        <span className="badge purple">Normal</span>
      </div>

      {/* ===== BODY ===== */}
      <div className="modal-body">
        <div className="form-grid">
          <div>
            <label>Task Status</label>
            <select value={form.status} onChange={handleStatusChange}>
              <option value="OPEN">Open</option>
              <option value="IN_PROGRESS">In Progress</option>
              <option value="IN_REVIEW">In Review</option>
              <option value="ON_HOLD">On Hold</option>
            </select>
          </div>

          <div className="full">
            <label>Description</label>
            <div className="editor-toolbar">
              <button>B</button>
              <button>I</button>
              <button>U</button>
            </div>
            <textarea
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
            />
          </div>

          <div>
            <label>Task Owner</label>
            <input
              value={form.owner}
              onChange={(e) =>
                setForm({ ...form, owner: e.target.value })
              }
            />
          </div>

          <div>
            <label>Assigned To</label>
            <input
              value={form.assignee}
              onChange={(e) =>
                setForm({ ...form, assignee: e.target.value })
              }
            />
          </div>

          <div>
            <label>Start Date</label>
            <input
              type="date"
              value={form.startDate}
              onChange={(e) =>
                setForm({ ...form, startDate: e.target.value })
              }
            />
          </div>

          <div>
            <label>End Date</label>
            <input
              type="date"
              value={form.endDate}
              onChange={(e) =>
                setForm({ ...form, endDate: e.target.value })
              }
            />
          </div>

          <div>
            <label>Priority</label>
            <select
              value={form.priority}
              onChange={(e) =>
                setForm({ ...form, priority: e.target.value })
              }
            >
              <option value="LOW">LOW</option>
              <option value="MEDIUM">MEDIUM</option>
              <option value="HIGH">HIGH</option>
            </select>
          </div>
        </div>

        {/* ===== TABS ===== */}
        <div className="tabs">
          {[
            ["comment", "Comment"],
            ["subtasks", "Sub Tasks"],
            ["documents", "Documents"],
            ["log", "Log Hours"],
            ["history", "Task History"],
          ].map(([key, label]) => (
            <button
              key={key}
              className={activeTab === key ? "active" : ""}
              onClick={() => setActiveTab(key)}
            >
              {label}
            </button>
          ))}
        </div>

        {activeTab === "comment" && (
          <div className="comment-box">
            <textarea placeholder="Add a comment..." />
            <div className="comment-footer">
              <button className="attach-btn">📎 Attachment</button>
              <button className="submit-btn">Add</button>
            </div>
          </div>
        )}
      </div>

      {/* ===== FOOTER ===== */}
      <div className="modal-footer">
        <button className="submit-btn" onClick={handleSave}>
          Save Changes
        </button>

        <button
          className="submit-btn"
          onClick={handleDelete}
          style={{ background: "#ef4444", marginLeft: "12px" }}
        >
          Delete Task
        </button>
      </div>
    </Modal>
  );
}
