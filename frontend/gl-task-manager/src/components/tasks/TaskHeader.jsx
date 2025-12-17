import { Plus } from "lucide-react";

export default function TaskHeader({ onAdd }) {
  return (
    <div className="task-header">
      <h2>Tasks</h2>

      <button className="green-btn" onClick={onAdd}>
        <Plus size={16} style={{ marginRight: 6 }} />
        Add Task
      </button>
    </div>
  );
}
