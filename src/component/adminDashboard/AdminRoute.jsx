import { Navigate, useLocation } from "react-router-dom";

// Only an account with the ADMIN role gets past this. Everything else is sent
// to the login page and told why.
const AdminRoute = ({ children }) => {
  const location = useLocation();
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  if (!token || role !== "ADMIN") {
    return (
      <Navigate
        to="/login"
        replace
        state={{
          from: location.pathname,
          notice: token
            ? "The admin dashboard needs an admin account."
            : "Sign in with an admin account to open the admin dashboard.",
        }}
      />
    );
  }

  return children;
};

export default AdminRoute;
