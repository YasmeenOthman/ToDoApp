// import React, { useState } from "react";
// import jwt_decode from "jwt-decode";
// import { useNavigate } from "react-router-dom";
// import { Link } from "react-router-dom";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { faBars } from "@fortawesome/free-solid-svg-icons";
// import LogoutIcon from "@mui/icons-material/Logout";
// import TaskIcon from "@mui/icons-material/Task";
// import HomeIcon from "@mui/icons-material/Home";
// import Modal from "../Modal/Modal";
// import "./Nav.css";

// const Nav = () => {
//   const [isNavExpanded, setIsNavExpanded] = useState(false);
//   const [isModalOpen, setIsModalOpen] = useState(false);

//   const navigate = useNavigate("");

//   const token = localStorage.getItem("token");
//   let username = "";

//   if (token) {
//     let decoded = jwt_decode(token);
//     username = decoded.username;
//   }

//   function handleLogOut() {
//     setIsModalOpen(true);
//   }

//   function onConfirm() {
//     if (token) {
//       localStorage.removeItem("token");
//       navigate("/");
//       setIsNavExpanded(!isNavExpanded);
//     } else {
//       return;
//     }
//     setIsModalOpen(false);
//   }
//   return (
//     <div className="navbar">
//       <Link id="mainTitle" to="/">
//         <h1>Plan Your Day...</h1>
//       </Link>
//       {/* Conditionally render the menu icon */}
//       <div
//         className="menu-icon"
//         onClick={() => {
//           setIsNavExpanded(!isNavExpanded);
//         }}
//       >
//         <FontAwesomeIcon icon={faBars} />
//       </div>

//       <div className={isNavExpanded ? "menu-expanded" : "menu-items"}>
//         {token ? (
//           <div>
//             <Link to="/">
//               <button
//                 title="Home"
//                 className="btn"
//                 onClick={() => {
//                   setIsNavExpanded(false);
//                 }}
//               >
//                 <HomeIcon sx={{ fontSize: 30 }} />
//               </button>
//             </Link>

//             <Link to="/task">
//               <button
//                 className="btn"
//                 title="add tasks"
//                 onClick={() => {
//                   setIsNavExpanded(false);
//                 }}
//               >
//                 <TaskIcon sx={{ fontSize: 30 }} />
//               </button>
//             </Link>

//             <Link>
//               <button
//                 title="logout"
//                 onClick={() => {
//                   handleLogOut();
//                 }}
//                 className="btn"
//               >
//                 <LogoutIcon sx={{ fontSize: 25 }} />
//               </button>
//             </Link>
//             {isModalOpen && (
//               <Modal
//                 onCancel={() => {
//                   setIsModalOpen(false);
//                   setIsNavExpanded(false);
//                 }}
//                 onConfirm={onConfirm}
//                 modalTitle={"Logout"}
//               />
//             )}
//           </div>
//         ) : (
//           <div>
//             <Link to="/login">
//               <button
//                 className="btn"
//                 onClick={() => {
//                   setIsNavExpanded(false);
//                 }}
//               >
//                 Login
//               </button>
//             </Link>
//             <Link to="/signup">
//               <button
//                 className="btn"
//                 onClick={() => {
//                   setIsNavExpanded(!isNavExpanded);
//                 }}
//               >
//                 SignUp
//               </button>
//             </Link>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Nav;

import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import LogoutIcon from "@mui/icons-material/Logout";
import TaskIcon from "@mui/icons-material/Task";
import HomeIcon from "@mui/icons-material/Home";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import Modal from "../Modal/Modal";
import "./Nav.css";

const linkClass = ({ isActive }) =>
  `nav-link ${isActive ? "nav-link--on" : ""}`;

const Nav = () => {
  const [isNavExpanded, setIsNavExpanded] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const closeMenu = () => setIsNavExpanded(false);

  const handleLogoutConfirm = () => {
    localStorage.removeItem("token");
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
              <button
                type="button"
                className="nav-link"
                onClick={() => setIsModalOpen(true)}
              >
                <LogoutIcon fontSize="small" />
                Log out
              </button>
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
          modalTitle="Logout"
          onCancel={() => setIsModalOpen(false)}
          onConfirm={handleLogoutConfirm}
        />
      )}
    </header>
  );
};

export default Nav;
