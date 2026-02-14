import { Navigate, Outlet } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const ProtectedRoute = () => {
  const { user } = useContext(AuthContext);

  // agar user login nahi hai → login page
  if (!user) return <Navigate to="/login" replace />;

  // agar user login hai → andar ke saare routes render
  return <Outlet />;
};

export default ProtectedRoute;