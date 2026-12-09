import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
// import axios from "axios";
import api from "../../api";
import { ToastContainer, toast } from "react-toastify";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import toastOptions from "../../Toastify";
import "react-toastify/dist/ReactToastify.css";
import { setToken } from "../../auth";
import "./login.css";

const Login = () => {
  const [user, setUser] = useState({ email: "", password: "" });
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser((prev) => ({ ...prev, [name]: value }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      // const res = await axios.post("http://localhost:8000/user/login", user);
      const res = await api.post("/user/login", user);
      // localStorage.setItem("token", res.data.token);
      setToken(res.data.token);
      toast.success("Welcome back!", {
        ...toastOptions,
        autoClose: 1200,
        onClose: () => navigate("/"),
      });
    } catch (err) {
      toast.error(err.response?.data?.msg || "Login failed", toastOptions);
      setSubmitting(false);
    }
  };

  return (
    <main className="auth">
      <div className="auth__card">
        <h1 className="auth__title">Log in</h1>
        <p className="auth__sub">
          Don’t have an account?{" "}
          <Link to="/signup" className="auth__link">
            Sign up
          </Link>
        </p>

        <form onSubmit={handleLogin}>
          <div className="auth__field">
            <label htmlFor="email" className="auth__label">
              Email
            </label>
            <input
              className="auth__input"
              type="email"
              id="email"
              name="email"
              placeholder="you@example.com"
              autoComplete="email"
              value={user.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="auth__field">
            <label htmlFor="password" className="auth__label">
              Password
            </label>
            <div className="auth__password">
              <input
                className="auth__input"
                type={passwordVisible ? "text" : "password"}
                id="password"
                name="password"
                placeholder="Enter your password"
                autoComplete="current-password"
                value={user.password}
                onChange={handleChange}
                required
              />
              <button
                type="button"
                className="auth__toggle"
                onClick={() => setPasswordVisible(!passwordVisible)}
                aria-label={passwordVisible ? "Hide password" : "Show password"}
              >
                {passwordVisible ? <VisibilityOff /> : <Visibility />}
              </button>
            </div>
          </div>

          <button type="submit" className="auth__submit" disabled={submitting}>
            {submitting ? "Logging in…" : "Log in"}
          </button>
        </form>
      </div>
      <ToastContainer />
    </main>
  );
};

export default Login;
