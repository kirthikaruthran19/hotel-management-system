import { Navigate } from "react-router-dom";

function AdminProtectedRoute({ children }) {

  const isAdminLoggedIn =
    localStorage.getItem("adminLoggedIn");

  return isAdminLoggedIn
    ? children
    : <Navigate to="/admin/login" />;
}

export default AdminProtectedRoute;