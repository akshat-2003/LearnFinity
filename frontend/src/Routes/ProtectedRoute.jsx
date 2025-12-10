import Cookies from "js-cookie";
import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, allowedRole }) => {
    const token = Cookies.get("token");
    const role = Cookies.get("role");

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    if (role !== allowedRole) {
        return <Navigate to={`/${role}/home`} replace />;
    }

    return children;
};

export default ProtectedRoute;
