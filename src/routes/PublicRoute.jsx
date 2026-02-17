import { Navigate, Outlet } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const PublicRoute = () => {
  const { user, authLoading } = useContext(AuthContext);

  if (authLoading) return null;

  // agar already login hai → dashboard
  if (user) return <Navigate to="/dashboard" replace />;

  return <Outlet />;
};

export default PublicRoute;
