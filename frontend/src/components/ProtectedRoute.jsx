import React, { useEffect } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { showErrorToast } from "../components/CustomToast";
import AppLayout from "../layouts/AppLayout";
import { isTokenValid } from "../utils/auth";

const ProtectedRoute = ({ children }) => {
  const location = useLocation();
  const tokenOk = isTokenValid();

  useEffect(() => {
    // Only show toast once per session when redirecting to login
    if (!tokenOk) {
      const toastShown = sessionStorage.getItem('authToastShown');
      const justLoggedOut = sessionStorage.getItem('justLoggedOut');
      
      // Check if we're not already on the login page and haven't shown toast yet
      // Also don't show if user just logged out (they already saw "Logged out successfully")
      if (location.pathname !== "/login" && !toastShown && !justLoggedOut) {
        showErrorToast("Please login to access this page");
        sessionStorage.setItem('authToastShown', 'true');
      }
      
      // Clear the justLoggedOut flag after a short delay
      if (justLoggedOut) {
        setTimeout(() => {
          sessionStorage.removeItem('justLoggedOut');
        }, 1000);
      }
    } else {
      // Clear the flags when user is authenticated
      sessionStorage.removeItem('authToastShown');
      sessionStorage.removeItem('justLoggedOut');
    }
  }, [tokenOk, location.pathname]);

  if (!tokenOk) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Wrap all protected routes with AppLayout (navbar always visible)
  return <AppLayout>{children}</AppLayout>;
};

export default ProtectedRoute;
