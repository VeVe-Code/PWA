import { Navigate } from "react-router-dom";

export default function PrivateRoute({ children }) {
  const user = JSON.parse(localStorage.getItem("user"));
  const admin = user?.role === "admin";

  if (!admin) return <Navigate to="/login" />;

  return children;
}
