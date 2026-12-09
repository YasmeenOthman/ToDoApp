import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import jwt_decode from "jwt-decode";
import { setTasks } from "../../slices/tasksSlice";
import AddTask from "./AddTask";
import TaskProgress from "./TaskProgress";
import TaskFilters from "./TaskFilters";
import TasksContainer from "./TasksContainer";

import { clearToken, useAuth } from "../../auth";
import "./task.css";

const Task = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [filter, setFilter] = useState("all");
  // const token = localStorage.getItem("token");
  const { token } = useAuth();

  useEffect(() => {
    if (!token) {
      navigate("/"); // change to your login route
      return;
    }

    let userId;
    try {
      userId = jwt_decode(token).userId;
    } catch {
      // localStorage.removeItem("token");
      clearToken();
      navigate("/"); // change to your login route
      return;
    }

    axios
      .get(`http://localhost:8000/task/${userId}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => dispatch(setTasks(res.data)))
      .catch((err) => console.log(err));
  }, [token, dispatch, navigate]);

  // AddTask decodes the token on render, so don't render it without one
  if (!token) return null;

  return (
    <div className="tasks-page">
      <div className="tasks-header">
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
