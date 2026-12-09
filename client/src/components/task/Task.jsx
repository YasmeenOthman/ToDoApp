import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Navigate } from "react-router-dom";
// import axios from "axios";
import api from "../../api";

import { useAuth } from "../../auth"; // adjust the path to where auth.js lives
import { setTasks } from "../../slices/tasksSlice";
import AddTask from "./AddTask";
import TaskProgress from "./TaskProgress";
import TaskFilters from "./TaskFilters";
import TasksContainer from "./TasksContainer";
import "./task.css";

const Task = () => {
  const dispatch = useDispatch();
  const [filter, setFilter] = useState("all");
  const { token, user } = useAuth();
  const userId = user?.userId;

  useEffect(() => {
    if (!token || !userId) return;

    // axios
    //   .get(`http://localhost:8000/task/${userId}`, {
    //     headers: { Authorization: `Bearer ${token}` },
    //   })
    //   .then((res) => dispatch(setTasks(res.data)))
    //   .catch((err) => console.log(err));
    api
      .get(`/task/${userId}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => dispatch(setTasks(res.data)))
      .catch((err) => console.log(err));
  }, [token, userId, dispatch]);

  // Safety net. AuthWrapper normally redirects before this point.
  if (!token || !user) return <Navigate to="/login" replace />;

  return (
    <div className="tasks-page">
      <div className="tasks-header">
        <p className="tasks-greeting">Hi, {user.username}</p>
        <h2 className="tasks-title">Today’s tasks</h2>
        <TaskProgress />
      </div>
      <AddTask />
      <TaskFilters filter={filter} onChange={setFilter} />
      <TasksContainer filter={filter} />
    </div>
  );
};

export default Task;
