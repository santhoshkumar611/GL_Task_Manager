import TaskColumn from "./TaskColumn";
import { useTasks } from "../../hooks/useTasks";

const COLUMNS = [
  { key: "OPEN", label: "Open" },
  { key: "IN_PROGRESS", label: "In Progress" },
  { key: "IN_REVIEW", label: "In Review" },
  { key: "ON_HOLD", label: "On Hold" }
];

export default function KanbanBoard() {
  const { tasks } = useTasks();

  return (
    <div className="kanban">
      {COLUMNS.map(col => (
        <TaskColumn
          key={col.key}
          title={col.label}
          tasks={tasks.filter(t => t.status === col.key)}
        />
      ))}
    </div>
  );
}
