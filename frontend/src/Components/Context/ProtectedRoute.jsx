// src/Components/Context/ProtectedRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "./AuthContext"; // adjust path if AuthContext is in the same folder

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth(); // check if user is logged in

  // If not authenticated, redirect to login page
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Otherwise render the children (protected page)
  return children;
};

export default ProtectedRoute;
