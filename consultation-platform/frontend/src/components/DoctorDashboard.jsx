import React, { useState, useEffect, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import UserService from "../services/user.service";
import AppointmentService from "../services/appointment.service";
import { Row, Col, Card, Spinner, Badge, ListGroup, Tabs, Tab, Button, Table } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { User, Calendar, Star, Activity, CheckCircle, XCircle, Video, TrendingUp, DollarSign, MessageCircle, Clock } from "lucide-react";
import AvailabilityManager from "./AvailabilityManager";
import DashboardLayout from "./DashboardLayout";

// --- Sub-components ---

const StatCard = ({ icon, title, value, subtext, color }) => (
    <Card className="border-0 shadow-sm h-100">
        <Card.Body className="d-flex align-items-center">
            <div className={`p-3 rounded-circle bg-${color} bg-opacity-10 text-${color} me-3`}>
                {icon}
            </div>
            <div>
                <p className="text-muted mb-1 small text-uppercase fw-bold">{title}</p>
                <h3 className="mb-0 fw-bold">{value}</h3>
                {subtext && <small className="text-muted" style={{ fontSize: "12px" }}>{subtext}</small>}
            </div>
        </Card.Body>
    </Card>
);

const AppointmentRequestList = ({ appointments, onUpdateStatus }) => {
    const pending = (Array.isArray(appointments) ? appointments : []).filter(a => a.status === 'PENDING');

    if (pending.length === 0) {
        return <p className="text-muted text-center py-3">No pending requests.</p>;
    }

    return (
        <ListGroup variant="flush">
            {pending.map((apt) => (
                <ListGroup.Item key={apt.id} className="d-flex justify-content-between align-items-center py-3 px-0 border-bottom">
                    <div>
                        <div className="fw-bold d-flex align-items-center mb-1">
                            <User size={16} className="me-2 text-primary" />
                            {apt.patient ? apt.patient.username : "Patient"}
                        </div>
                        <div className="small text-muted mb-1">
                            <Calendar size={12} className="me-1" />
                            {new Date(apt.appointmentTime).toLocaleString()}
                        </div>
                        {apt.reason && <div className="small text-muted fst-italic">"{apt.reason}"</div>}
                    </div>
                    <div className="d-flex gap-2">
                        <Button
                            size="sm"
                            variant="success"
                            className="d-flex align-items-center gap-1 rounded-pill px-3"
                            onClick={() => onUpdateStatus(apt.id, "CONFIRMED")}
                        >
                            <CheckCircle size={14} /> Accept
                        </Button>
                        <Button
                            size="sm"
                            variant="danger"
                            className="d-flex align-items-center gap-1 rounded-pill px-3"
                            onClick={() => onUpdateStatus(apt.id, "CANCELLED")}
                        >
                            <XCircle size={14} /> Reject
                        </Button>
                    </div>
                </ListGroup.Item>
            ))}
        </ListGroup>
    );
};

const UpcomingFeedBuilder = ({ appointments, onChat }) => {
    const confirmed = (Array.isArray(appointments) ? appointments : []).filter(a => a.status === 'CONFIRMED');

    if (confirmed.length === 0) {
        return <p className="text-muted text-center py-3">No upcoming sessions.</p>;
    }

    return (
        <ListGroup variant="flush">
            {confirmed.map((apt) => (
                <ListGroup.Item key={apt.id} className="py-3 px-0 border-bottom">
                    <div className="mb-3">
                        <div className="d-flex justify-content-between align-items-center mb-1">
                            <h6 className="fw-bold mb-0">{apt.patient ? apt.patient.username : "Patient"}</h6>
                            <Badge bg="info" bg-opacity="10" className="text-info bg-opacity-75">Follow-up</Badge>
                        </div>
                        <div className="text-muted small d-flex align-items-center">
                            <Clock size={14} className="me-1" />
                            {new Date(apt.appointmentTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            <span className="mx-2">•</span>
                            <Video size={14} className="me-1" /> Video Call
                        </div>
                    </div>
                    <div className="d-flex gap-2">
                        <Button
                            variant="light"
                            size="sm"
                            className="flex-grow-1 text-primary bg-primary bg-opacity-10 border-0 d-flex align-items-center justify-content-center"
                            onClick={() => apt.patient && onChat(apt.patient)}
                        >
                            <MessageCircle size={16} className="me-1" /> Chat
                        </Button>
                        <Button
                            variant="primary"
                            size="sm"
                            className="flex-grow-1 d-flex align-items-center justify-content-center"
                            onClick={() => window.open(`/meeting/${apt.id}`, '_blank')}
                        >
                            <Video size={16} className="me-1" /> Join Call
                        </Button>
                    </div>
                </ListGroup.Item>
            ))}
        </ListGroup>
    )
}

const PatientList = () => (
    <Table hover responsive className="align-middle mb-0">
        <thead className="bg-light small text-uppercase text-muted">
            <tr>
                <th className="border-0 ps-3">Name</th>
                <th className="border-0">Age/Gender</th>
                <th className="border-0">Last Visit</th>
                <th className="border-0 text-end pe-3">Action</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td className="ps-3 fw-bold">John Doe</td>
                <td className="text-muted">32 / M</td>
                <td>12 Feb 2024</td>
                <td className="text-end pe-3"><Button size="sm" variant="light" className="text-primary fw-bold">View History</Button></td>
            </tr>
            <tr>
                <td className="ps-3 fw-bold">Jane Smith</td>
                <td className="text-muted">28 / F</td>
                <td>10 Feb 2024</td>
                <td className="text-end pe-3"><Button size="sm" variant="light" className="text-primary fw-bold">View History</Button></td>
            </tr>
            <tr>
                <td className="ps-3 fw-bold">Robert Brown</td>
                <td className="text-muted">45 / M</td>
                <td>05 Feb 2024</td>
                <td className="text-end pe-3"><Button size="sm" variant="light" className="text-primary fw-bold">View History</Button></td>
            </tr>
        </tbody>
    </Table>
);

const EarningsChart = () => (
    <div className="text-center py-5 bg-light rounded-3 border border-dashed">
        <TrendingUp size={48} className="text-muted mb-3 opacity-50" />
        <p className="text-muted mb-0">Earnings Graph Visualization Placeholder</p>
        <small className="text-muted">Charts would be implemented here using Recharts or Chart.js</small>
    </div>
);


import ChatWindow from "./ChatWindow";

// ... existing imports

const DoctorDashboard = () => {
    const { currentUser } = useContext(AuthContext);
    const navigate = useNavigate();
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [appointments, setAppointments] = useState([]);
    const [showChat, setShowChat] = useState(false);
    const [activeRecipient, setActiveRecipient] = useState(null);

    const handleOpenChat = (patient) => {
        setActiveRecipient(patient);
        setShowChat(true);
    };

    const handleUpdateStatus = async (appointmentId, status) => {
        try {
            await AppointmentService.updateAppointmentStatus(appointmentId, status);
            // Refresh appointments
            const aptRes = await AppointmentService.getMyAppointments();
            setAppointments(Array.isArray(aptRes.data) ? aptRes.data : []);
            // Verify if we should show a toast or alert (for now, just refresh)
        } catch (error) {
            console.error("Error updating appointment status:", error);
            alert("Failed to update status.");
        }
    };

    useEffect(() => {
        if (!currentUser) {
            navigate("/login");
            return;
        }

        const fetchData = async () => {
            setLoading(true);
            try {
                const dashboardRes = await UserService.getDashboardData();
                setStats(dashboardRes.data);

                const aptRes = await AppointmentService.getMyAppointments();
                setAppointments(Array.isArray(aptRes.data) ? aptRes.data : []);
            } catch (error) {
                console.error("Error fetching doctor dashboard data:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [currentUser, navigate]);

    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center min-vh-100">
                <Spinner animation="border" variant="primary" />
            </div>
        );
    }

    return (
        <DashboardLayout role="doctor" onChatSelect={handleOpenChat} currentUser={currentUser}>
            {/* Header */}
            <div className="mb-4">
                <h3 className="fw-bold mb-1">Welcome, Dr. {currentUser.username}! 👨‍⚕️</h3>
                <p className="text-muted">Manage your practice and patients efficiently.</p>
            </div>

            {/* Overview Cards */}
            <Row className="mb-4 g-3">
                <Col md={3}>
                    <StatCard
                        icon={<Calendar size={24} />}
                        title="Appointments"
                        value={stats?.totalAppointments || 0}
                        subtext="Total Sessions"
                        color="primary"
                    />
                </Col>
                <Col md={3}>
                    <StatCard
                        icon={<Activity size={24} />}
                        title="Pending"
                        value={stats?.pendingAppointments || 0}
                        subtext="Requests awaiting"
                        color="warning"
                    />
                </Col>
                <Col md={3}>
                    <StatCard
                        icon={<DollarSign size={24} />}
                        title="Revenue"
                        value="$2,450"
                        subtext="This Month"
                        color="success"
                    />
                </Col>
                <Col md={3}>
                    <StatCard
                        icon={<Star size={24} />}
                        title="Rating"
                        value={stats?.averageRating ? stats.averageRating.toFixed(1) : "N/A"}
                        subtext={`${stats?.totalReviews || 0} Reviews`}
                        color="info"
                    />
                </Col>
            </Row>

            <Row>
                <Col lg={8}>
                    <Card className="shadow-sm border-0 mb-4 bg-white rounded-4 overflow-hidden">
                        <Card.Header className="bg-white border-bottom py-3 px-4">
                            <h5 className="mb-0 fw-bold">Practice Management</h5>
                        </Card.Header>
                        <Card.Body className="p-0">
                            <Tabs defaultActiveKey="requests" id="doctor-dashboard-tabs" className="custom-tabs px-4 pt-3 border-bottom-0">
                                <Tab eventKey="requests" title="Appointment Requests">
                                    <div className="p-4">
                                        <AppointmentRequestList appointments={appointments} onUpdateStatus={handleUpdateStatus} />
                                    </div>
                                </Tab>
                                <Tab eventKey="patients" title="Patient List">
                                    <div className="p-0">
                                        <PatientList />
                                    </div>
                                </Tab>
                                <Tab eventKey="earnings" title="Earnings & Analytics">
                                    <div className="p-4">
                                        <EarningsChart />
                                    </div>
                                </Tab>
                            </Tabs>
                        </Card.Body>
                    </Card>
                </Col>

                <Col lg={4}>
                    <Card className="shadow-sm border-0 mb-4 rounded-4">
                        <Card.Header className="bg-white border-bottom py-3 px-4">
                            <h6 className="mb-0 fw-bold">Availability Manager</h6>
                        </Card.Header>
                        <Card.Body className="p-3">
                            <AvailabilityManager />
                        </Card.Body>
                    </Card>

                    <Card className="shadow-sm border-0 mb-4 rounded-4">
                        <Card.Header className="bg-white border-bottom py-3 px-4">
                            <h6 className="mb-0 fw-bold">Upcoming Sessions</h6>
                        </Card.Header>
                        <Card.Body className="p-3 pt-0">
                            <UpcomingFeedBuilder appointments={appointments} onChat={handleOpenChat} />
                            <Button
                                variant="link"
                                className="w-100 text-decoration-none small fw-bold"
                                onClick={() => navigate("/schedule")}
                            >
                                View Full Schedule
                            </Button>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            {/* Chat Window */}
            {showChat && activeRecipient && (
                <ChatWindow
                    currentUser={currentUser}
                    recipientId={activeRecipient.id}
                    recipientName={activeRecipient.username}
                    onClose={() => setShowChat(false)}
                />
            )}
        </DashboardLayout>
    );
};

export default DoctorDashboard;
