import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../auth";

const AuthWrapper = () => {
  const location = useLocation();
  const { isLoggedIn } = useAuth();

  return isLoggedIn ? (
    <Outlet />
  ) : (
    <Navigate to="/login" replace state={{ from: location }} />
  );
};

export default AuthWrapper;
