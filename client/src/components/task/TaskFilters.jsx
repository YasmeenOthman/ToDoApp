import { useSelector } from "react-redux";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "active", label: "Active" },
  { key: "completed", label: "Completed" },
];

const TaskFilters = ({ filter, onChange }) => {
  const tasks = useSelector((state) => state.tasks.tasks);
  const done = tasks.filter((t) => t.status === "completed").length;

  const counts = {
    all: tasks.length,
    active: tasks.length - done,
    completed: done,
  };

  return (
    <div className="filters" role="group" aria-label="Filter tasks">
      {FILTERS.map(({ key, label }) => (
        <button
          key={key}
          type="button"
          className={`filter-pill ${filter === key ? "filter-pill--on" : ""}`}
          aria-pressed={filter === key}
          onClick={() => onChange(key)}
        >
          {label} {counts[key]}
        </button>
      ))}
    </div>
  );
};

export default TaskFilters;
