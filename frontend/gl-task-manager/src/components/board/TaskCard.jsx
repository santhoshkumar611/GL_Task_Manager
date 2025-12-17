import { Draggable } from "@hello-pangea/dnd";

export default function TaskCard({ task, index, onClick }) {
  return (
    <Draggable draggableId={String(task.id)} index={index}>
      {(provided) => (
        <div
          className={`task-card ${task.status}`}
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          onClick={onClick}
          style={{
            cursor: "grab",
            ...provided.draggableProps.style,
          }}
        >
          <div className="task-left-bar" />

          <div className="task-content">
            <div className="task-title">{task.title}</div>

            <div className="task-meta">
              <span>PN - {task.id}</span>
              <span>Project Name</span>
              <span>{task.priority}</span>
              {task.end_date && (
                <span>📅 {task.end_date.slice(0, 10)}</span>
              )}
            </div>

            <div className="task-footer">
              <span>👤 {task.assignee || "User Name"}</span>
              <button className="notify-btn">
                {task.status === "ON_HOLD"
                  ? "Send Alert"
                  : "Send Notification"}
              </button>
            </div>
          </div>
        </div>
      )}
    </Draggable>
  );
}
