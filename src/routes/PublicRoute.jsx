import { Navigate, Outlet } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const PublicRoute = () => {
  const { user } = useContext(AuthContext);

  // agar user already login hai → dashboard
  if (user) return <Navigate to="/dashboard" replace />;

  return <Outlet />;
};

export default PublicRoute;
