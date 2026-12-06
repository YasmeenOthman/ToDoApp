import { useSelector } from "react-redux";

const TaskProgress = () => {
  const tasks = useSelector((state) => state.tasks.tasks);
  const total = tasks.length;
  const done = tasks.filter((t) => t.status === "completed").length;
  const percent = total ? Math.round((done / total) * 100) : 0;

  return (
    <div className="progress">
      <p className="progress-text">
        {total === 0 ? "No tasks yet" : `${done} of ${total} completed`}
      </p>
      <div
        className="progress-track"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        aria-label="Tasks completed"
      >
        <div className="progress-fill" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
};

export default TaskProgress;
