import { useState } from "react";
import Modal from "../common/Modal";
import RichTextEditor from "../common/RichTextEditor";
import { createTask } from "../../services/taskService";

export default function AddTaskModal({ onClose }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    owner: "",
    assignee: "",
    startDate: "",
    endDate: "",
    priority: "MEDIUM",
  });

  const handleSubmit = async () => {
    try {
      await createTask({
        title: form.title,
        description: form.description,
        owner: form.owner,
        assignee: form.assignee,
        start_date: form.startDate,
        end_date: form.endDate,
        priority: form.priority,
        status: "OPEN",
      });

      // Notify listeners that tasks changed so UI can refresh without a full page reload
      window.dispatchEvent(new CustomEvent("tasks:changed"));

      onClose(); // close modal after success
    } catch (err) {
      console.error("Failed to create task", err);
      alert("Failed to create task");
    }
  };

  return (
    <Modal onClose={onClose}>
      {/* ===== HEADER ===== */}
      <div className="modal-header">
        <h3>Add Task</h3>
      </div>

      {/* ===== BODY ===== */}
      <div className="modal-body">
        <div className="form-grid">
          {/* Task Name */}
          <div className="full">
            <label>Task Name</label>
            <input
              placeholder="Enter task name"
              value={form.title}
              onChange={(e) =>
                setForm({ ...form, title: e.target.value })
              }
            />
          </div>

          {/* Description (Rich Text) */}
          <div className="full">
            <label>Description</label>
            <RichTextEditor
              value={form.description}
              onChange={(val) =>
                setForm({ ...form, description: val })
              }
            />
          </div>

          {/* Owner */}
          <div>
            <label>Task Owner</label>
            <input
              placeholder="Owner name"
              value={form.owner}
              onChange={(e) =>
                setForm({ ...form, owner: e.target.value })
              }
            />
          </div>

          {/* Assignee */}
          <div>
            <label>Assign To</label>
            <input
              placeholder="User name"
              value={form.assignee}
              onChange={(e) =>
                setForm({ ...form, assignee: e.target.value })
              }
            />
          </div>

          {/* Start Date */}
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

          {/* End Date */}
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

          {/* Priority */}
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
      </div>

      {/* ===== FOOTER ===== */}
      <div className="modal-footer">
        <button className="submit-btn" onClick={handleSubmit}>
          Add
        </button>
      </div>
    </Modal>
  );
}
