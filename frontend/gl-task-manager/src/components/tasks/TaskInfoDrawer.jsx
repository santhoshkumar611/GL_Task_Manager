import { useEffect, useState } from "react";
import Modal from "../common/Modal";
import {
  getTaskById,
  updateTask,
  deleteTask
} from "../../services/taskService";

export default function TaskInfoDrawer({ task, onClose }) {
  const [data, setData] = useState(null);
  const [activeTab, setActiveTab] = useState("comment");
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    let mounted = true;

    const load = async () => {
      try {
        const res = await getTaskById(task.id);
        if (mounted) setData(res);
      } catch (err) {
        console.error("Failed to load task", err);
      }
    };

    if (task && task.id) load();

    return () => { mounted = false; };
  }, [task.id]);

  async function saveTask() {
    await updateTask(data.id, data);
    // Notify board to refresh and close drawer
    window.dispatchEvent(new CustomEvent("tasks:changed"));
    setEditing(false);
    onClose();
  }

  async function removeTask() {
    await deleteTask(data.id);
    // Notify board to refresh and close drawer
    window.dispatchEvent(new CustomEvent("tasks:changed"));
    onClose();
  }

  if (!data) return null;

  return (
    <Modal onClose={onClose}>
      {/* ===== HEADER ===== */}
      <div className="modal-header">
        <h3>Task Info</h3>
      </div>

      {/* ===== BODY ===== */}
      <div className="modal-body">
        <h4>{data.title}</h4>

        <div className="badges">
          <span className="badge green">{data.status}</span>
          <span className="badge red">ID {data.id}</span>
          <span className="badge blue">Project</span>
          <span className="badge purple">{data.priority}</span>
        </div>

        <div className="form-grid">
          <div className="full">
            <label>Status</label>
            <select
              disabled={!editing}
              value={data.status}
              onChange={(e) =>
                setData({ ...data, status: e.target.value })
              }
            >
              <option>OPEN</option>
              <option>IN_PROGRESS</option>
              <option>IN_REVIEW</option>
              <option>ON_HOLD</option>
            </select>
          </div>

          <div className="full">
            <label>Description</label>
            <textarea
              disabled={!editing}
              value={data.description}
              onChange={(e) =>
                setData({ ...data, description: e.target.value })
              }
            />
          </div>

          <div>
            <label>Owner</label>
            <input
              disabled={!editing}
              value={data.owner}
              onChange={(e) =>
                setData({ ...data, owner: e.target.value })
              }
            />
          </div>

          <div>
            <label>Assignee</label>
            <input
              disabled={!editing}
              value={data.assignee}
              onChange={(e) =>
                setData({ ...data, assignee: e.target.value })
              }
            />
          </div>

          <div>
            <label>Start Date</label>
            <input
              type="date"
              disabled={!editing}
              value={data.start_date || ""}
              onChange={(e) =>
                setData({ ...data, start_date: e.target.value })
              }
            />
          </div>

          <div>
            <label>End Date</label>
            <input
              type="date"
              disabled={!editing}
              value={data.end_date || ""}
              onChange={(e) =>
                setData({ ...data, end_date: e.target.value })
              }
            />
          </div>

          <div>
            <label>Priority</label>
            <select
              disabled={!editing}
              value={data.priority}
              onChange={(e) =>
                setData({ ...data, priority: e.target.value })
              }
            >
              <option>LOW</option>
              <option>MEDIUM</option>
              <option>HIGH</option>
            </select>
          </div>
        </div>

        {/* ===== FOOTER ACTIONS ===== */}
        <div className="modal-footer">
          {!editing ? (
            <button className="submit-btn" onClick={() => setEditing(true)}>
              Edit
            </button>
          ) : (
            <button className="submit-btn" onClick={saveTask}>
              Save
            </button>
          )}

          <button
            className="notify-btn"
            style={{ background: "#ef4444", marginLeft: 12 }}
            onClick={removeTask}
          >
            Delete
          </button>
        </div>

        {/* ===== TABS ===== */}
        <div className="tabs">
          <button
            className={activeTab === "comment" ? "active" : ""}
            onClick={() => setActiveTab("comment")}
          >
            Comment
          </button>
          <button>Sub Tasks</button>
          <button>Documents</button>
          <button>Log Hours</button>
          <button>Task History</button>
        </div>
      </div>
    </Modal>
  );
}
