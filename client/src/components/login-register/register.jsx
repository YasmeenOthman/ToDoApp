import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
// import axios from "axios";
import api, { getErrorMessage } from "../../api";
import { ToastContainer, toast } from "react-toastify";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import toastOptions from "../../Toastify";
import "react-toastify/dist/ReactToastify.css";
import "./login.css";

// Returns an error message, or "" when the value is fine
const validate = (name, value) => {
  if (name === "username" && value.trim().length < 3) {
    return "Username must be at least 3 characters long.";
  }
  if (name === "password") {
    if (value.length < 8) return "Password must be at least 8 characters long.";
    if (!/[A-Z]/.test(value)) return "Add at least one capital letter.";
    if (!/\W/.test(value)) return "Add at least one symbol.";
  }
  return "";
};

const SignUp = () => {
  const [user, setUser] = useState({ username: "", email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  // Once an error is showing, keep it up to date while the person types
  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: validate(name, value) }));
    }
  };

  // First check happens when leaving the field
  const handleBlur = (e) => {
    const { name, value } = e.target;
    setErrors((prev) => ({ ...prev, [name]: validate(name, value) }));
  };

  const handleSignUp = async (e) => {
    e.preventDefault();

    const nextErrors = {
      username: validate("username", user.username),
      password: validate("password", user.password),
    };
    setErrors(nextErrors);

    const firstInvalid = Object.keys(nextErrors).find((k) => nextErrors[k]);
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    setSubmitting(true);
    try {
      // await axios.post("http://localhost:8000/user/signup", user);
      await api.post("/user/signup", user);
      toast.success("Account created! Taking you to log in…", {
        ...toastOptions,
        autoClose: 1200,
        onClose: () => navigate("/login"),
      });
    } catch (err) {
      toast.error(getErrorMessage(err) || "Signup failed", toastOptions);
      setSubmitting(false);
    }
  };

  return (
    <main className="auth">
      <div className="auth__card">
        <h1 className="auth__title">Sign up</h1>
        <p className="auth__sub">
          Already have an account?{" "}
          <Link to="/login" className="auth__link">
            Log in
          </Link>
        </p>

        <form onSubmit={handleSignUp} noValidate>
          <div className="auth__field">
            <label htmlFor="username" className="auth__label">
              Username
            </label>
            <input
              className="auth__input"
              type="text"
              id="username"
              name="username"
              placeholder="Your username"
              autoComplete="username"
              value={user.username}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(errors.username)}
              aria-describedby={errors.username ? "username-msg" : undefined}
              required
            />
            {errors.username && (
              <p id="username-msg" className="auth__error" role="alert">
                {errors.username}
              </p>
            )}
          </div>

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
                placeholder="Create a password"
                autoComplete="new-password"
                value={user.password}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(errors.password)}
                aria-describedby="password-msg"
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
            {errors.password ? (
              <p id="password-msg" className="auth__error" role="alert">
                {errors.password}
              </p>
            ) : (
              <p id="password-msg" className="auth__hint">
                8+ characters, one capital letter and one symbol.
              </p>
            )}
          </div>

          <button type="submit" className="auth__submit" disabled={submitting}>
            {submitting ? "Creating account…" : "Sign up"}
          </button>
        </form>
      </div>
      <ToastContainer />
    </main>
  );
};

export default SignUp;
