import { Navigate, Outlet } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const ProtectedRoute = () => {
  const { user, authLoading } = useContext(AuthContext);

  //  jab tak auth decide ho raha hai
  if (authLoading) return null; // ya loader

  //  not logged in
  if (!user) return <Navigate to="/" replace />;

  // ✅ logged in
  return <Outlet />;
};

export default ProtectedRoute;
