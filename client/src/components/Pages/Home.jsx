import { Link } from "react-router-dom";
import { useAuth } from "../../auth";
import AddTaskIcon from "@mui/icons-material/AddTask";
import EditIcon from "@mui/icons-material/Edit";
import DoneAllIcon from "@mui/icons-material/DoneAll";
import Quote from "./Quote";
import "./Home.css";

const FEATURES = [
  {
    title: "Create",
    text: "Capture a task in seconds, right when it comes to mind.",
    Icon: AddTaskIcon,
  },
  {
    title: "Manage",
    text: "Edit or delete tasks any time, and filter what you see.",
    Icon: EditIcon,
  },
  {
    title: "Track",
    text: "Tick tasks off and watch your progress bar fill up.",
    Icon: DoneAllIcon,
  },
];

function Home() {
  // const token = localStorage.getItem("token");
  const { token } = useAuth();

  return (
    <main className="main-content">
      <section className="hero-section">
        <div className="hero-text">
          <h1>Organize your day, one task at a time.</h1>

          <p className="description">
            Create tasks, track your progress and stay on top of your daily,
            weekly and monthly goals, all in one place.
          </p>

          <div className="hero-buttons">
            <Link to={token ? "/task" : "/signup"} className="cta-button">
              {token ? "Go to my tasks" : "Get started"}
            </Link>
            {!token && (
              <Link to="/login" className="cta-button cta-button--ghost">
                Log in
              </Link>
            )}
          </div>
        </div>

        <div className="task-preview" aria-hidden="true">
          <div className="preview-task">Review project requirements</div>
          <div className="preview-task preview-task--done">
            Set up the database
          </div>
          <div className="preview-task">Enhance the user interface</div>
        </div>
      </section>
      <div className="hero-quote">
        <Quote />
      </div>

      <section className="features">
        {FEATURES.map(({ title, text, Icon }) => (
          <div className="ft" key={title}>
            <div className="bd">
              <Icon />
            </div>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </section>
    </main>
  );
}

export default Home;
