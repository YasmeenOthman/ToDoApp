import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";

const TaskItem = ({
  task,
  selecting = false,
  selected = false,
  onSelect,
  onToggle,
  onEdit,
  onDelete,
}) => {
  const isDone = task.status === "completed";

  // Selection mode: the whole card is one big checkbox
  if (selecting) {
    return (
      <label
        className={`task-card task-card--select ${
          isDone ? "task-card--done" : ""
        } ${selected ? "task-card--selected" : ""}`}
      >
        <input
          type="checkbox"
          className="task-check"
          checked={selected}
          onChange={onSelect}
        />
        <span className="task-text">{task.text}</span>
      </label>
    );
  }

  return (
    <div className={`task-card ${isDone ? "task-card--done" : ""}`}>
      <label className="task-label">
        <input
          type="checkbox"
          className="task-check"
          checked={isDone}
          onChange={onToggle}
        />
        <span className="task-text">{task.text}</span>
      </label>

      <div className="task-actions">
        <button
          type="button"
          className="task-icon-btn"
          onClick={onDelete}
          aria-label="Delete task"
        >
          <DeleteIcon />
        </button>
        <button
          type="button"
          className="task-icon-btn"
          onClick={onEdit}
          disabled={isDone}
          aria-label="Edit task"
        >
          <EditIcon />
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
