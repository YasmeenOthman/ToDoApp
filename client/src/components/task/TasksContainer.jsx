import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ToastContainer, toast } from "react-toastify";
import ChecklistIcon from "@mui/icons-material/Checklist";
import DeleteIcon from "@mui/icons-material/Delete";
import "react-toastify/dist/ReactToastify.css";

import api, { getErrorMessage } from "../../api";
import { updateTask, deleteTask } from "../../slices/tasksSlice";
import toastOptions from "../../Toastify";
import EditTask from "./EditTask";
import TaskItem from "./TaskItem";
import Modal from "../Modal/Modal";
import "./task.css";
import { useAuth } from "../../auth";

const TasksContainer = ({ filter = "all" }) => {
  const tasks = useSelector((state) => state.tasks.tasks);
  const dispatch = useDispatch();
  const { token } = useAuth();

  // single edit / delete
  const [showEditOverlay, setShowEditOverlay] = useState(false);
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deleteTaskId, setDeleteTaskId] = useState(null);

  // multi-select
  const [selecting, setSelecting] = useState(false);
  const [selectedIds, setSelectedIds] = useState([]);
  const [bulkModalOpen, setBulkModalOpen] = useState(false);
  const [busy, setBusy] = useState(false);

  // ---------- Filtering ----------
  const visibleTasks = tasks.filter((task) => {
    if (filter === "active") return task.status !== "completed";
    if (filter === "completed") return task.status === "completed";
    return true;
  });

  // Only count what's actually on screen, so a filter change can't
  // make you delete tasks you can't see
  const selectedVisible = visibleTasks.filter((t) =>
    selectedIds.includes(t._id),
  );
  const allSelected =
    visibleTasks.length > 0 && selectedVisible.length === visibleTasks.length;

  // ---------- Edit ----------
  const handleEdit = (taskId) => {
    setEditingTaskId(taskId);
    setShowEditOverlay(true);
  };

  const handleCancelEdit = () => {
    setEditingTaskId(null);
    setShowEditOverlay(false);
  };

  // ---------- Delete one ----------
  const handleDelete = (taskId) => {
    setDeleteTaskId(taskId);
    setIsModalOpen(true);
  };

  const handleDeleteConfirm = async () => {
    try {
      const res = await api.delete(`/task/delete/${deleteTaskId}`);
      toast.success(res.data.msg, toastOptions);
      dispatch(deleteTask(deleteTaskId));
    } catch (error) {
      toast.error(getErrorMessage(error), toastOptions);
    } finally {
      setIsModalOpen(false);
      setDeleteTaskId(null);
    }
  };

  // ---------- Toggle completed ----------
  const handleCheckboxChange = async (taskId) => {
    const task = tasks.find((t) => t._id === taskId);
    if (!task) return;

    const newValue = {
      ...task,
      status: task.status === "pending" ? "completed" : "pending",
    };

    try {
      await api.put(`/task/update/${taskId}`, newValue);
      dispatch(updateTask({ taskId, newValue }));
    } catch (error) {
      toast.error(getErrorMessage(error), toastOptions);
    }
  };

  // ---------- Multi-select ----------
  const exitSelecting = () => {
    setSelecting(false);
    setSelectedIds([]);
  };

  const toggleSelect = (id) =>
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );

  const handleSelectAll = () =>
    setSelectedIds(allSelected ? [] : visibleTasks.map((t) => t._id));

  const handleBulkDelete = async () => {
    if (busy) return;
    setBusy(true);

    const ids = selectedVisible.map((t) => t._id);

    try {
      const res = await api.post(
        "/task/delete-many",
        { ids },
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );

      // The server answered, so remove them from the list
      ids.forEach((id) => dispatch(deleteTask(id)));

      toast.success(
        res.data.msg ||
          `Deleted ${ids.length} ${ids.length === 1 ? "task" : "tasks"}`,
        toastOptions,
      );
      setBulkModalOpen(false);
      exitSelecting();
    } catch (error) {
      // Nothing was deleted, so keep the selection and let the person retry
      console.log(error);
      toast.error(getErrorMessage(error), toastOptions);
      setBulkModalOpen(false);
    } finally {
      setBusy(false);
    }
  };

  const emptyMessage = {
    all: "Nothing planned yet. Add your first task.",
    active: "No active tasks. Nice work!",
    completed: "No completed tasks yet.",
  }[filter];

  const count = selectedVisible.length;

  return (
    <div className="task-list">
      {tasks.length > 0 && (
        <div className="bulk-bar">
          {selecting ? (
            <>
              <p className="bulk-count" aria-live="polite">
                {count} selected
              </p>
              <div className="bulk-actions">
                <button
                  type="button"
                  className="bulk-btn"
                  onClick={handleSelectAll}
                >
                  {allSelected ? "Deselect all" : "Select all"}
                </button>
                <button
                  type="button"
                  className="bulk-btn bulk-btn--danger"
                  disabled={count === 0}
                  onClick={() => setBulkModalOpen(true)}
                >
                  <DeleteIcon fontSize="small" />
                  Delete{count > 0 ? ` (${count})` : ""}
                </button>
                <button
                  type="button"
                  className="bulk-btn"
                  onClick={exitSelecting}
                >
                  Cancel
                </button>
              </div>
            </>
          ) : (
            visibleTasks.length > 0 && (
              <div className="bulk-actions">
                <button
                  type="button"
                  className="bulk-btn"
                  onClick={() => setSelecting(true)}
                >
                  <ChecklistIcon fontSize="small" />
                  Select tasks
                </button>
              </div>
            )
          )}
        </div>
      )}

      {visibleTasks.length === 0 ? (
        <p className="task-empty">{emptyMessage}</p>
      ) : (
        visibleTasks.map((task) => (
          <TaskItem
            key={task._id}
            task={task}
            selecting={selecting}
            selected={selectedIds.includes(task._id)}
            onSelect={() => toggleSelect(task._id)}
            onToggle={() => handleCheckboxChange(task._id)}
            onEdit={() => handleEdit(task._id)}
            onDelete={() => handleDelete(task._id)}
          />
        ))
      )}

      {isModalOpen && (
        <Modal
          modalTitle="Delete task"
          message="This task will be removed from your list."
          confirmLabel="Delete"
          danger
          onCancel={() => setIsModalOpen(false)}
          onConfirm={handleDeleteConfirm}
        />
      )}

      {bulkModalOpen && (
        <Modal
          modalTitle="Delete selected tasks"
          message={`This will permanently delete ${count} ${
            count === 1 ? "task" : "tasks"
          }.`}
          confirmLabel={busy ? "Deleting…" : "Delete all"}
          danger
          onCancel={() => !busy && setBulkModalOpen(false)}
          onConfirm={handleBulkDelete}
        />
      )}

      {showEditOverlay && (
        <EditTask
          tasks={tasks}
          taskId={editingTaskId}
          closeEditOverlay={handleCancelEdit}
        />
      )}

      <ToastContainer />
    </div>
  );
};

export default TasksContainer;
