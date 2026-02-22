import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const RoleBasedRoute = ({ children, allowedRoles }) => {
    const { currentUser } = useContext(AuthContext);

    if (!currentUser) {
        return <Navigate to="/login" replace />;
    }

    if (!allowedRoles.some(role => currentUser.roles.includes(role))) {
        // Redirect to their appropriate dashboard if they try to access a forbidden one
        if (currentUser.roles.includes("ROLE_PROVIDER")) {
            return <Navigate to="/dashboard/doctor" replace />;
        } else {
            return <Navigate to="/dashboard/patient" replace />;
        }
    }

    return children;
};

export default RoleBasedRoute;
