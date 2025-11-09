import { useState,useEffect } from "react";

const withAuthentication = (WrappedComponent) => {
  return function AuthComponent(props) {
    const [loading, setLoading] = useState(true);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    useEffect(() => {
        const token = localStorage.getItem("token");
        setIsAuthenticated(!!token);
        setLoading(false);
    }, []);


    if (loading) {
      return <div>Loading...</div>; // or a spinner
    }

    if (!isAuthenticated) {
      return <Navigate to="/login" />;
    }

    return <WrappedComponent {...props} />;
  };
};

export default withAuthentication;