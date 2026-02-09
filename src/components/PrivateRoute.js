import React, { useEffect, useState } from "react";
import { API_BASE_URL } from "./utils";

const PrivateRoute = ({ children }) => {
  const [haveAccess, setHaveAccess] = useState(true);
  const [isLoading, setIsLoading] = useState(true);

  const checkAuth = async () => {
    await fetch(`${API_BASE_URL}/admin/auth-check`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        AuthToken: localStorage.getItem("authToken"),
      },
    })
      .then((data) => data.json())
      .then((res) => {
        setHaveAccess(res.status);
        setIsLoading(false);
      });
  };

  useEffect(() => {
    checkAuth();
  }, []);

  if (isLoading) {
    return (
      <>
        <h2>Checking Access.... Please wait...</h2>
      </>
    );
  }

  if (haveAccess) {
    return children;
  }

  return (
    <>
      <h1>No Access</h1>
    </>
  );
};

export default PrivateRoute;
