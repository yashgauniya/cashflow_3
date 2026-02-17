import { Navigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const AuthRedirect = () => {
  const { user, authLoading } = useContext(AuthContext);

  if (authLoading) return null;

  return user
    ? <Navigate to="/dashboard" replace />
    : <Navigate to="/" replace />;
};

export default AuthRedirect;
