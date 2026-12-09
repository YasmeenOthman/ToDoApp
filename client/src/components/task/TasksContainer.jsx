import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ToastContainer, toast } from "react-toastify";
// import axios from "axios";
import api from "../../api";
import "react-toastify/dist/ReactToastify.css";

import { updateTask, deleteTask } from "../../slices/tasksSlice";
import toastOptions from "../../Toastify";
import EditTask from "./EditTask";
import TaskItem from "./TaskItem";
import Modal from "../Modal/Modal";
import "./task.css";

const TasksContainer = ({ filter = "all" }) => {
  const tasks = useSelector((state) => state.tasks.tasks);
  const dispatch = useDispatch();

  // edit state
  const [showEditOverlay, setShowEditOverlay] = useState(false);
  const [editingTaskId, setEditingTaskId] = useState(null);

  // delete state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deleteTaskId, setDeleteTaskId] = useState(null);

  // ---------- Edit ----------
  const handleEdit = (taskId) => {
    setEditingTaskId(taskId);
    setShowEditOverlay(true);
  };

  const handleCancelEdit = () => {
    setEditingTaskId(null);
    setShowEditOverlay(false);
  };

  // ---------- Delete ----------
  const handleDelete = (taskId) => {
    setDeleteTaskId(taskId);
    setIsModalOpen(true);
  };

  const handleDeleteConfirm = async () => {
    try {
      // const res = await axios.delete(
      //   `http://localhost:8000/task/delete/${deleteTaskId}`,
      // );
      const res = await api.delete(`/task/delete/${deleteTaskId}`);
      toast.success(res.data.msg, toastOptions);
      dispatch(deleteTask(deleteTaskId));
    } catch (error) {
      toast.error(error.response?.data?.msg || error.message, toastOptions);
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
      // await axios.put(`http://localhost:8000/task/update/${taskId}`, newValue);
      await api.put(`/task/update/${taskId}`, newValue);
      dispatch(updateTask({ taskId, newValue }));
    } catch (error) {
      toast.error(error.response?.data?.msg || error.message, toastOptions);
    }
  };

  // ---------- Filtering ----------
  const visibleTasks = tasks.filter((task) => {
    if (filter === "active") return task.status !== "completed";
    if (filter === "completed") return task.status === "completed";
    return true;
  });

  const emptyMessage = {
    all: "Nothing planned yet. Add your first task.",
    active: "No active tasks. Nice work!",
    completed: "No completed tasks yet.",
  }[filter];

  return (
    <div className="task-list">
      {visibleTasks.length === 0 ? (
        <p className="task-empty">{emptyMessage}</p>
      ) : (
        visibleTasks.map((task) => (
          <TaskItem
            key={task._id}
            task={task}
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
          // danger
          onCancel={() => setIsModalOpen(false)}
          onConfirm={handleDeleteConfirm}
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
