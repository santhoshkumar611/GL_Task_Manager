import { Droppable } from "@hello-pangea/dnd";
import TaskCard from "./TaskCard";

export default function TaskColumn({ title, status, tasks, onTaskClick }) {
  return (
    <div className={`column ${status}`}>
      <h4>
        {title} ({tasks.length})
      </h4>

      <Droppable droppableId={status}>
        {(provided) => (
          <div
            className="cards"
            ref={provided.innerRef}
            {...provided.droppableProps}
          >
            {tasks.map((task, index) => (
              <TaskCard
                key={task.id}
                task={task}
                index={index}
                onClick={() => onTaskClick(task)}
              />
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  );
}
