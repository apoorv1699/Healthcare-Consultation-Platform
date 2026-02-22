import React from "react";
import Sidebar from "./Sidebar";
import RightPanel from "./RightPanel";
import { Container } from "react-bootstrap";
import NotificationBell from "./NotificationBell";

const DashboardLayout = ({ children, role, onChatSelect, currentUser }) => {
    return (
        <div className="d-flex min-vh-100 bg-theme-background">
            {/* Sidebar (Left) */}
            <Sidebar role={role} />

            {/* Main Content (Center) */}
            <div className="flex-grow-1" style={{ marginLeft: "250px", marginRight: "300px", minHeight: "100vh" }}>
                <Container fluid className="py-4 px-4 position-relative">
                    <div className="position-absolute top-0 end-0 p-4">
                        <NotificationBell currentUser={currentUser} />
                    </div>
                    {children}
                </Container>
            </div>

            {/* Right Panel (Right) */}
            <RightPanel onSelectChat={onChatSelect} />
        </div>
    );
};

export default DashboardLayout;
