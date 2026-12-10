import { useEffect, useId, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import api, { getErrorMessage } from "../../api";
import { updateTask } from "../../slices/tasksSlice";
import "./EditTask.css";

const EditTask = ({ taskId, tasks, closeEditOverlay }) => {
  const dispatch = useDispatch();
  const dialogRef = useRef(null);
  const titleId = useId();
  const inputId = useId();
  const errorId = useId();

  // The task is already in the Redux list, so no extra request is needed
  const task = tasks.find((t) => t._id === taskId);

  const [text, setText] = useState(task?.text ?? "");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal(); // focuses the input, the first focusable element
    return () => dialog.close();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    const trimmed = text.trim();

    if (!trimmed) {
      setError("Task text can’t be empty.");
      return;
    }
    if (!task) return;

    const newValue = { ...task, text: trimmed };
    setSaving(true);
    setError("");

    try {
      await api.put(`task/update/${taskId}`, newValue);
      dispatch(updateTask({ taskId, newValue }));
      closeEditOverlay();
    } catch {
      // setError("Couldn’t save the task. Please try again.");
      setError(
        getErrorMessage(error, "Couldn’t save the task. Please try again."),
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="edit-dialog"
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault(); // Escape key
        closeEditOverlay();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) closeEditOverlay(); // backdrop click
      }}
    >
      <form className="edit__form" onSubmit={handleSubmit}>
        <h2 id={titleId} className="edit__title">
          Edit task
        </h2>

        <div>
          <label htmlFor={inputId} className="edit__label">
            Task
          </label>
          <input
            id={inputId}
            className="edit__input"
            type="text"
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              if (error) setError("");
            }}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? errorId : undefined}
          />
          {error && (
            <p id={errorId} className="edit__error" role="alert">
              {error}
            </p>
          )}
        </div>

        <div className="edit__actions">
          <button
            type="button"
            className="edit__btn edit__btn--cancel"
            onClick={closeEditOverlay}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="edit__btn edit__btn--save"
            disabled={saving}
          >
            {saving ? "Saving…" : "Save"}
          </button>
        </div>
      </form>
    </dialog>
  );
};

export default EditTask;
