import { useEffect, useId, useRef, useState } from "react";
import LogoutIcon from "@mui/icons-material/Logout";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import "./ProfileMenu.css";

const ProfileMenu = ({ user, onLogout }) => {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const buttonRef = useRef(null);
  const panelId = useId();

  // While open: close on outside click, and on Escape (focus returns to the button)
  useEffect(() => {
    if (!open) return;

    const handleClick = (e) => {
      if (!wrapRef.current?.contains(e.target)) setOpen(false);
    };
    const handleKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  const initial = user.username.charAt(0).toUpperCase();

  return (
    <div className="profile" ref={wrapRef}>
      <button
        ref={buttonRef}
        type="button"
        className="profile__btn"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="profile__avatar" aria-hidden="true">
          {initial}
        </span>
        <span className="profile__name">{user.username}</span>
        <KeyboardArrowDownIcon
          fontSize="small"
          className={`profile__chevron ${open ? "profile__chevron--open" : ""}`}
        />
      </button>

      {open && (
        <div id={panelId} className="profile__panel">
          <div className="profile__info">
            <span
              className="profile__avatar profile__avatar--lg"
              aria-hidden="true"
            >
              {initial}
            </span>
            <div>
              <p className="profile__fullname">{user.username}</p>
              {user.email && <p className="profile__email">{user.email}</p>}
            </div>
          </div>

          <button
            type="button"
            className="profile__item"
            onClick={() => {
              setOpen(false);
              onLogout();
            }}
          >
            <LogoutIcon fontSize="small" />
            Log out
          </button>
        </div>
      )}
    </div>
  );
};

export default ProfileMenu;
