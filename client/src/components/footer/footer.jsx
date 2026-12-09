import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import EmailIcon from "@mui/icons-material/Email";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../auth";
import "./footer.css";

// TODO: replace these with your real links
const GITHUB_URL = "https://github.com/YasmeenOthman";
const REPO_URL = "https://github.com/YasmeenOthman/ToDoApp";
const LINKEDIN_URL = "https://www.linkedin.com/in/yasmeen-othman-98411b19a/";
const EMAIL = "you@example.com";

const COMPACT_ROUTES = ["/login", "/signup"];

function Footer() {
  const { pathname } = useLocation();
  // const token = localStorage.getItem("token");
  const { token } = useAuth();

  const scrollToTop = () => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  if (COMPACT_ROUTES.includes(pathname)) {
    return (
      <footer className="site-footer site-footer--compact">
        <p>
          &copy; {new Date().getFullYear()} Yasmeen Othman. All rights reserved.
        </p>
      </footer>
    );
  }

  return (
    <footer className="site-footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <p className="footer__logo">Plan Your Day...</p>
          <p className="footer__tagline">
            A simple task manager to help you organize your day, one task at a
            time.
          </p>
          <div className="footer__social">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
            >
              <GitHubIcon />
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
            >
              <LinkedInIcon />
            </a>
            <a href={`mailto:${EMAIL}`} aria-label="Send an email">
              <EmailIcon />
            </a>
          </div>
        </div>

        <nav className="footer__col" aria-label="Footer">
          <h2 className="footer__heading">Navigate</h2>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            {token ? (
              <li>
                <Link to="/task">My tasks</Link>
              </li>
            ) : (
              <>
                <li>
                  <Link to="/login">Log in</Link>
                </li>
                <li>
                  <Link to="/signup">Sign up</Link>
                </li>
              </>
            )}
          </ul>
        </nav>

        <div className="footer__col">
          {/* <h2 className="footer__heading">About this project</h2>
          <ul className="footer__stack" aria-label="Technologies used">
            {STACK.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul> */}
          <a
            className="footer__repo"
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            View the source code
          </a>
        </div>
      </div>

      <div className="footer__bar">
        <p>
          &copy; {new Date().getFullYear()} Yasmeen Othman. All rights reserved.
        </p>
        <button type="button" className="footer__top" onClick={scrollToTop}>
          Back to top <ArrowUpwardIcon fontSize="small" />
        </button>
      </div>
    </footer>
  );
}

export default Footer;
