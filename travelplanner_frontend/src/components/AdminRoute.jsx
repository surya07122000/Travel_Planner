import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

export default function AdminRoute({ children }) {
  const auth = useSelector((s) => s.auth);
  const isAdmin =
    auth?.user?.roles?.includes("ROLE_ADMIN") ||
    auth?.user?.roles?.includes("ADMIN");

  return isAdmin ? children : <Navigate to="/" />;
}
