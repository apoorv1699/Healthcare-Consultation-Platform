import React, { useContext } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import {
    LayoutDashboard,
    Calendar,
    FileText,
    CreditCard,
    MessageSquare,
    Settings,
    LogOut,
    Activity,
    Users,
    Star
} from "lucide-react";
import { Button } from "react-bootstrap";

const Sidebar = ({ role }) => {
    const location = useLocation();
    const { logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const isActive = (path) => location.pathname === path;

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    const patientLinks = [
        { icon: <LayoutDashboard size={20} />, label: "Overview", path: "/dashboard/patient" },
        { icon: <Calendar size={20} />, label: "Appointments", path: "/dashboard/patient/appointments" },
        { icon: <FileText size={20} />, label: "Medical Records", path: "/dashboard/patient/records" },
        { icon: <CreditCard size={20} />, label: "Payments", path: "/dashboard/patient/payments" },
        { icon: <MessageSquare size={20} />, label: "Messages", path: "/dashboard/patient/messages" },
    ];

    const doctorLinks = [
        { icon: <LayoutDashboard size={20} />, label: "Overview", path: "/dashboard/doctor" },
        { icon: <Calendar size={20} />, label: "Schedule", path: "/dashboard/doctor/schedule" },
        { icon: <Users size={20} />, label: "My Patients", path: "/dashboard/doctor/patients" },
        { icon: <CreditCard size={20} />, label: "Earnings", path: "/dashboard/doctor/earnings" },
        { icon: <Star size={20} />, label: "Reviews", path: "/dashboard/doctor/reviews" },
    ];

    const links = role === "doctor" ? doctorLinks : patientLinks;

    return (
        <div className="bg-theme-surface border-end border-theme shadow-sm h-100 d-flex flex-column" style={{ width: "250px", minHeight: "100vh", position: "fixed", left: 0, top: 0, zIndex: 1000 }}>
            {/* Logo Area */}
            <div className="p-4 border-bottom border-theme d-flex align-items-center">
                <div className="bg-primary p-1 rounded text-white me-2 d-flex align-items-center justify-content-center" style={{ width: 32, height: 32 }}>
                    <Activity size={20} />
                </div>
                <h5 className="mb-0 fw-bold">Consult<span className="text-primary">Pro</span></h5>
            </div>

            {/* Navigation Links */}
            <div className="flex-grow-1 py-4 px-3">
                <p className="text-muted small fw-bold text-uppercase px-3 mb-3">Menu</p>
                <div className="d-flex flex-column gap-2">
                    {links.map((link, index) => (
                        <Link
                            key={index}
                            to={link.path}
                            className={`d-flex align-items-center gap-3 px-3 py-2 rounded-3 text-decoration-none transition-all ${isActive(link.path) ? "bg-gradient-primary-soft text-primary fw-bold shadow-sm" : "text-secondary hover-shadow hover-bg-white"}`}
                            style={{ transition: "all 0.2s" }}
                        >
                            {link.icon}
                            <span className="fw-medium">{link.label}</span>
                        </Link>
                    ))}
                </div>

                <p className="text-muted small fw-bold text-uppercase px-3 mt-4 mb-3">Settings</p>
                <Link
                    to="/profile"
                    className={`d-flex align-items-center gap-3 px-3 py-2 rounded text-decoration-none ${isActive("/profile") ? "bg-primary text-white" : "text-secondary"}`}
                >
                    <Settings size={20} />
                    <span className="fw-medium">Settings</span>
                </Link>
            </div>

            {/* Logout Button */}
            <div className="p-3 border-top">
                <Button
                    variant="light"
                    className="w-100 d-flex align-items-center justify-content-center gap-2 text-danger border-0 bg-danger bg-opacity-10 header-hover"
                    onClick={handleLogout}
                >
                    <LogOut size={18} />
                    Log Out
                </Button>
            </div>
        </div>
    );
};

export default Sidebar;
