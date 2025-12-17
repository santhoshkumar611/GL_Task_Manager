import { useState, useEffect } from "react";
import { DragDropContext } from "@hello-pangea/dnd";
import TaskColumn from "./TaskColumn";
import TaskInfoDrawer from "../tasks/TaskInfoDrawer";
import { useTasks } from "../../hooks/useTasks";

const STATUSES = [
  { key: "OPEN", label: "Open" },
  { key: "IN_PROGRESS", label: "In Progress" },
  { key: "IN_REVIEW", label: "In Review" },
  { key: "ON_HOLD", label: "On Hold" }
];

export default function TaskBoard() {
  const { tasks, updateStatus, reload } = useTasks();
  const [selectedTask, setSelectedTask] = useState(null);

  function onDragEnd(result) {
    const { destination, source, draggableId } = result;

    if (!destination) return;
    if (destination.droppableId === source.droppableId) return;

    updateStatus(draggableId, destination.droppableId);
  }

  useEffect(() => {
    const handler = () => reload();
    window.addEventListener("tasks:changed", handler);
    return () => window.removeEventListener("tasks:changed", handler);
  }, [reload]);

  return (
    <>
      <DragDropContext onDragEnd={onDragEnd}>
        <div className="board">
          {STATUSES.map((s) => (
            <TaskColumn
              key={s.key}
              title={s.label}
              status={s.key}
              tasks={tasks.filter((t) => t.status === s.key)}
              onTaskClick={setSelectedTask}
            />
          ))}
        </div>
      </DragDropContext>

      {selectedTask && (
        <TaskInfoDrawer
          task={selectedTask}
          onClose={() => {
            setSelectedTask(null);
            reload();
          }}
        />
      )}
    </>
  );
}
