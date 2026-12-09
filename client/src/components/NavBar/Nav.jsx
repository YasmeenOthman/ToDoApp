import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { clearToken, useAuth } from "../../auth";
import LogoutIcon from "@mui/icons-material/Logout";
import TaskIcon from "@mui/icons-material/Task";
import HomeIcon from "@mui/icons-material/Home";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import Modal from "../Modal/Modal";
import ProfileMenu from "./ProfileMenu";
import "./Nav.css";

const linkClass = ({ isActive }) =>
  `nav-link ${isActive ? "nav-link--on" : ""}`;

const Nav = () => {
  const [isNavExpanded, setIsNavExpanded] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();
  // const token = localStorage.getItem("token");

  const { token, user } = useAuth();

  const closeMenu = () => setIsNavExpanded(false);

  const handleLogoutConfirm = () => {
    // localStorage.removeItem("token");
    clearToken();
    setIsModalOpen(false);
    closeMenu();
    navigate("/");
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="nav-logo" onClick={closeMenu}>
          Plan Your Day...
        </Link>

        <button
          type="button"
          className="nav-toggle"
          aria-label={isNavExpanded ? "Close menu" : "Open menu"}
          aria-expanded={isNavExpanded}
          aria-controls="nav-menu"
          onClick={() => setIsNavExpanded(!isNavExpanded)}
        >
          {isNavExpanded ? <CloseIcon /> : <MenuIcon />}
        </button>

        <nav
          id="nav-menu"
          className={`nav-menu ${isNavExpanded ? "nav-menu--open" : ""}`}
        >
          {token ? (
            <>
              <NavLink to="/" className={linkClass} onClick={closeMenu}>
                <HomeIcon fontSize="small" />
                Home
              </NavLink>
              <NavLink to="/task" className={linkClass} onClick={closeMenu}>
                <TaskIcon fontSize="small" />
                Tasks
              </NavLink>

              {/* {user?.username && (
                <span className="nav-user" title={user.username}>
                  <span className="nav-user__avatar" aria-hidden="true">
                    {user.username.charAt(0).toUpperCase()}
                  </span>
                  
                  <span className="sr-only">Signed in as </span>
                  <span className="nav-user__name">{user.username}</span>
                </span>
              )}
              <button
                type="button"
                className="nav-link"
                onClick={() => setIsModalOpen(true)}
              >
                <LogoutIcon fontSize="small" />
                Log out
              </button> */}
              {user?.username ? (
                <ProfileMenu
                  user={user}
                  onLogout={() => setIsModalOpen(true)}
                />
              ) : (
                <button
                  type="button"
                  className="nav-link"
                  onClick={() => setIsModalOpen(true)}
                >
                  <LogoutIcon fontSize="small" />
                  Log out
                </button>
              )}
            </>
          ) : (
            <>
              <NavLink to="/login" className={linkClass} onClick={closeMenu}>
                Login
              </NavLink>
              <NavLink
                to="/signup"
                className="nav-link nav-link--cta"
                onClick={closeMenu}
              >
                Sign up
              </NavLink>
            </>
          )}
        </nav>
      </div>

      {isModalOpen && (
        <Modal
          modalTitle="Log out"
          message="You’ll need to log in again to see your tasks."
          confirmLabel="Log out"
          onCancel={() => setIsModalOpen(false)}
          onConfirm={handleLogoutConfirm}
        />
      )}
    </header>
  );
};

export default Nav;
