import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

export default function PublicRoute({ children }) {
  const { accessToken, isAdmin } = useSelector((state) => state.auth);

  if (accessToken && isAdmin) return <Navigate to="/admin/users" />;
  if (accessToken && !isAdmin) return <Navigate to="/home" />;

  return children;
}
