import { Navigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

// Ye route handle karega random URL
const AuthRedirect = () => {
  const { user } = useContext(AuthContext);

  // logged in → dashboard, logged out → home
  return user ? <Navigate to="/dashboard" replace /> : <Navigate to="/" replace />;
};

export default AuthRedirect;
