import React, { useContext, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { Spinner } from "react-bootstrap";

const Dashboard = () => {
    const { currentUser } = useContext(AuthContext);
    const navigate = useNavigate();

    useEffect(() => {
        if (!currentUser) {
            navigate("/login");
            return;
        }

        if (currentUser.roles.includes("ROLE_PROVIDER")) {
            navigate("/dashboard/doctor");
        } else {
            navigate("/dashboard/patient");
        }
    }, [currentUser, navigate]);

    return (
        <div className="d-flex justify-content-center align-items-center min-vh-100">
            <Spinner animation="border" variant="primary" />
        </div>
    );
};

export default Dashboard;
