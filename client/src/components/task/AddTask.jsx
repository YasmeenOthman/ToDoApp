import { updateNewTaskText, setTasks } from "../../slices/tasksSlice";
import { useDispatch, useSelector } from "react-redux";
import AddTaskIcon from "@mui/icons-material/AddTask";
import api from "../../api";
import { useAuth } from "../../auth";
import { toast } from "react-toastify";
import { getErrorMessage } from "../../api";

const AddTask = () => {
  const dispatch = useDispatch();
  const newTaskText = useSelector((state) => state.tasks.newTaskText);
  const { token, user } = useAuth();
  const userId = user?.userId;

  function handleChange(e) {
    dispatch(updateNewTaskText(e.target.value));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const res = await api.post(
        "/task/create",
        { text: newTaskText },
        { headers: { Authorization: `Bearer ${token} ` } },
      );

      // Make another API call to get updated tasks list after adding the new task
      const updatedTasks = await api.get(`/task/${userId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      dispatch(setTasks(updatedTasks.data));
      // Reset the task state to an empty string after adding the task
      dispatch(updateNewTaskText(""));
    } catch (err) {
      getErrorMessage(error);
      toast.error(err.message, toastOptions);
    }
  }

  return (
    <>
      <form className="form__input" onSubmit={handleSubmit}>
        <input
          type="text"
          name="task"
          id="task"
          placeholder="What to do..."
          value={newTaskText}
          className="taskInput"
          required
          onChange={handleChange}
        />
        <button className="addTodoBtn" type="submit">
          <AddTaskIcon />
        </button>
      </form>
    </>
  );
};

export default AddTask;
