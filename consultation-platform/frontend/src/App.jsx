import React, { useContext } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";
import { AuthProvider, AuthContext } from "./context/AuthContext";
import Home from "./components/Home";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Profile from "./components/Profile";
import Dashboard from "./components/Dashboard";

import { Navbar, Nav, Container, Button } from "react-bootstrap";
import PatientDashboard from "./components/PatientDashboard";
import DoctorDashboard from "./components/DoctorDashboard";
import SchedulePage from "./components/SchedulePage";
import MyPatients from "./components/MyPatients";
import Earnings from "./components/Earnings";
import Reviews from "./components/Reviews";
import VideoCall from "./components/VideoCall";
import PaymentPage from "./components/PaymentPage";
import RoleBasedRoute from "./components/RoleBasedRoute";
import { ThemeProvider, ThemeContext } from "./context/ThemeContext";
import { Activity, User, LogIn, LogOut, Sun, Moon } from "lucide-react";

const ThemeToggle = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  return (
    <Button
      variant="link"
      onClick={toggleTheme}
      className="nav-link d-flex align-items-center text-secondary border-0 bg-transparent me-2"
    >
      {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
    </Button>
  );
};

const Navigation = () => {
  const { currentUser, logout } = useContext(AuthContext);
  const location = useLocation();

  return (
    <Navbar expand="lg" sticky="top" className="shadow-sm bg-theme-surface border-bottom border-theme">
      <Container>
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-center fw-bold">
          <div className="bg-primary p-1 rounded text-white me-2 d-flex align-items-center justify-content-center" style={{ width: 32, height: 32 }}>
            <Activity size={20} />
          </div>
          <span>Consult<span className="text-primary">Pro</span></span>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-center">
            {/* Theme Toggle */}
            <ThemeToggle />

            {currentUser ? (
              <>
                <Nav.Link as={Link} to="/profile" active={location.pathname === "/profile"} className="d-flex align-items-center">
                  <User size={18} className="me-1" /> Profile
                </Nav.Link>
                <Button variant="link" onClick={logout} className="nav-link d-flex align-items-center text-secondary text-decoration-none border-0 bg-transparent">
                  <LogOut size={18} className="me-1" /> Logout
                </Button>
              </>
            ) : (
              <>
                <Nav.Link as={Link} to="/login" active={location.pathname === "/login"} className="d-flex align-items-center me-3">
                  <LogIn size={18} className="me-1" /> Login
                </Nav.Link>
                <Button as={Link} to="/signup" variant="primary" className="rounded-pill px-4">
                  Sign Up
                </Button>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <ThemeProvider>
          <div className="min-vh-100 bg-light font-sans" style={{ backgroundColor: 'var(--background)', color: 'var(--text-primary)' }}>
            <Navigation />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/dashboard" element={<Dashboard />} />

              {/* New Role-Based Routes */}
              <Route
                path="/dashboard/patient/*"
                element={
                  <RoleBasedRoute allowedRoles={["ROLE_USER"]}>
                    <PatientDashboard />
                  </RoleBasedRoute>
                }
              />

              <Route
                path="/dashboard/doctor"
                element={
                  <RoleBasedRoute allowedRoles={["ROLE_PROVIDER"]}>
                    <DoctorDashboard />
                  </RoleBasedRoute>
                }
              />
              <Route
                path="/dashboard/doctor/schedule"
                element={
                  <RoleBasedRoute allowedRoles={["ROLE_PROVIDER"]}>
                    <SchedulePage />
                  </RoleBasedRoute>
                }
              />
              <Route
                path="/dashboard/doctor/patients"
                element={
                  <RoleBasedRoute allowedRoles={["ROLE_PROVIDER"]}>
                    <MyPatients />
                  </RoleBasedRoute>
                }
              />
              <Route
                path="/dashboard/doctor/earnings"
                element={
                  <RoleBasedRoute allowedRoles={["ROLE_PROVIDER"]}>
                    <Earnings />
                  </RoleBasedRoute>
                }
              />
              <Route
                path="/dashboard/doctor/reviews"
                element={
                  <RoleBasedRoute allowedRoles={["ROLE_PROVIDER"]}>
                    <Reviews />
                  </RoleBasedRoute>
                }
              />
              <Route
                path="/schedule"
                element={
                  <RoleBasedRoute allowedRoles={["ROLE_PROVIDER"]}>
                    <SchedulePage />
                  </RoleBasedRoute>
                }
              />
              <Route
                path="/payment"
                element={
                  <PaymentPage />
                }
              />
              <Route
                path="/meeting/:meetingId"
                element={
                  <VideoCall />
                }
              />
            </Routes>
          </div>
        </ThemeProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
