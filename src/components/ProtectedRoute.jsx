import React, { useEffect } from "react";
import { isLoggedIn } from "../utils/auth";
import { navigateTo } from "../utils/router";

function ProtectedRoute({ children }) {
  const loggedIn = isLoggedIn();

  useEffect(() => {
    if (!loggedIn) {
      navigateTo("/login");
    }
  }, [loggedIn]);

  if (!loggedIn) {
    return null;
  }

  return children;
}

export default ProtectedRoute;
