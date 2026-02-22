import React, { useState, useEffect, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import UserService from "../services/user.service";
import AppointmentService from "../services/appointment.service";
import { Row, Col, Card, Spinner, Badge, ListGroup, Tabs, Tab, Button, ProgressBar } from "react-bootstrap";
import { useNavigate, useLocation } from "react-router-dom";
import { Calendar, Activity, CreditCard, FileText, Plus, Video, MessageSquare, Phone } from "lucide-react";
import BookAppointment from "./BookAppointment";
import DashboardLayout from "./DashboardLayout";
import ReviewService from "../services/review.service";
import { Modal, Form } from "react-bootstrap";
import { Star } from "lucide-react";
import ChatWindow from "./ChatWindow";
import SymptomChat from "./SymptomChat";
import AIService from "../services/ai.service";




// --- Sub-components for Cleaner Code ---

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

const QuickActionButton = ({ icon, label, onClick, color = "primary" }) => (
    <Button
        variant="white"
        className="d-flex flex-column align-items-center justify-content-center border shadow-sm p-3 h-100 w-100 hover-shadow transition-all"
        style={{ minHeight: "100px" }}
        onClick={onClick}
    >
        <div className={`p-2 rounded-circle bg-${color} bg-opacity-10 text-${color} mb-2`}>
            {icon}
        </div>
        <span className="small fw-bold text-dark">{label}</span>
    </Button>
);

const AppointmentList = ({ appointments, onChat, onRate }) => {
    if (!appointments || appointments.length === 0) {
        return <p className="text-muted text-center py-3">No appointments found.</p>;
    }

    const getStatusBadge = (status) => {
        switch (status) {
            case "CONFIRMED": return <Badge bg="success">Confirmed</Badge>;
            case "PENDING": return <Badge bg="warning" text="dark">Pending</Badge>;
            case "CANCELLED": return <Badge bg="danger">Cancelled</Badge>;
            case "COMPLETED": return <Badge bg="info">Completed</Badge>;
            default: return <Badge bg="secondary">{status}</Badge>;
        }
    };

    return (
        <ListGroup variant="flush">
            {appointments.map((apt) => (
                <ListGroup.Item key={apt.id} className="d-flex justify-content-between align-items-center py-3 px-0 border-bottom">
                    <div className="d-flex align-items-center gap-3">
                        <div className="text-center px-3 border-end">
                            <span className="d-block fw-bold h5 mb-0 text-primary">{new Date(apt.appointmentTime).getDate()}</span>
                            <span className="d-block small text-muted text-uppercase">{new Date(apt.appointmentTime).toLocaleString('default', { month: 'short' })}</span>
                        </div>
                        <div>
                            <div className="fw-bold d-flex align-items-center">
                                {new Date(apt.appointmentTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </div>
                            <div className="small text-muted mt-1">
                                Dr. {apt.provider ? apt.provider.username : "Provider"}
                            </div>
                            {apt.status === "CONFIRMED" && (
                                <Badge bg="primary" className="mt-1 d-inline-flex align-items-center gap-1">
                                    <Video size={10} /> Video Consultation
                                </Badge>
                            )}
                        </div>
                    </div>
                    <div className="text-end">
                        <div className="d-flex flex-column align-items-end">
                            {getStatusBadge(apt.status)}
                            <div className="mt-2 text-end">
                                {apt.provider && (
                                    <Button size="sm" variant="outline-primary" className="me-2 py-0 px-2" style={{ fontSize: "12px" }} onClick={() => onChat(apt.provider)}>
                                        <MessageSquare size={12} className="me-1" /> Chat
                                    </Button>
                                )}
                                {apt.status === "CONFIRMED" && (
                                    <Button size="sm" variant="outline-primary" className="me-2 py-0 px-2" style={{ fontSize: "12px" }} onClick={() => window.open(`/meeting/${apt.id}`, '_blank')}>Join</Button>
                                )}
                                {apt.status === "COMPLETED" && (
                                    <Button size="sm" variant="warning" className="me-2 py-0 px-2 text-dark" style={{ fontSize: "12px" }} onClick={() => onRate(apt)}>
                                        <Star size={12} className="me-1" /> Rate Doctor
                                    </Button>
                                )}
                                {apt.status === "PENDING" && (
                                    <Button size="sm" variant="outline-danger" className="py-0 px-2" style={{ fontSize: "12px" }}>Cancel</Button>
                                )}
                            </div>
                        </div>
                    </div>
                </ListGroup.Item>
            ))}
        </ListGroup>
    );
};


const ReviewModal = ({ show, onHide, appointment, onSubmit }) => {
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            await ReviewService.addReview({
                doctorId: appointment.provider.id,
                rating,
                comment
            });
            onSubmit();
            onHide();
        } catch (error) {
            console.error("Error submitting review:", error);
            alert("Failed to submit review. Please try again.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <Modal show={show} onHide={onHide} centered>
            <Modal.Header closeButton className="border-0 pb-0">
                <Modal.Title className="fw-bold">Rate Your Experience</Modal.Title>
            </Modal.Header>
            <Modal.Body className="pt-2">
                <p className="text-muted small mb-4">How was your session with Dr. {appointment?.provider?.username}?</p>
                <Form onSubmit={handleSubmit}>
                    <Form.Group className="mb-4 text-center">
                        <div className="d-flex justify-content-center gap-2">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <Star
                                    key={star}
                                    size={32}
                                    className={`cursor-pointer ${star <= rating ? "text-warning fill-warning" : "text-muted"}`}
                                    onClick={() => setRating(star)}
                                    style={{ cursor: 'pointer' }}
                                />
                            ))}
                        </div>
                        <div className="mt-2 fw-bold text-dark">{rating} / 5 Stars</div>
                    </Form.Group>
                    <Form.Group className="mb-4">
                        <Form.Label className="small fw-bold">Your Comments</Form.Label>
                        <Form.Control
                            as="textarea"
                            rows={3}
                            placeholder="Tell us what you liked or what could be improved..."
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            className="bg-light border-0"
                            required
                        />
                    </Form.Group>
                    <Button variant="primary" type="submit" className="w-100 rounded-pill py-2" disabled={submitting}>
                        {submitting ? "Submitting..." : "Submit Review"}
                    </Button>
                </Form>
            </Modal.Body>
        </Modal>
    );
};


const PrescriptionsList = () => (
    <ListGroup variant="flush">
        <ListGroup.Item className="d-flex justify-content-between align-items-center py-3 px-0 border-bottom">
            <div>
                <h6 className="mb-1 fw-bold">Amoxicillin 500mg</h6>
                <p className="mb-0 small text-muted">Dr. Smith • 2 times a day • 5 days</p>
            </div>
            <Button size="sm" variant="light" className="text-primary border"><FileText size={16} /> PDF</Button>
        </ListGroup.Item>
        <ListGroup.Item className="d-flex justify-content-between align-items-center py-3 px-0">
            <div>
                <h6 className="mb-1 fw-bold">Paracetamol 650mg</h6>
                <p className="mb-0 small text-muted">Dr. Smith • SOS • 3 days</p>
            </div>
            <Button size="sm" variant="light" className="text-primary border"><FileText size={16} /> PDF</Button>
        </ListGroup.Item>
    </ListGroup>
);

const MedicalRecordsList = () => (
    <div className="text-center py-4">
        <div className="bg-light rounded-3 border border-dashed p-4 mb-3 d-inline-block">
            <div className="text-muted mb-2"><FileText size={32} /></div>
            <p className="mb-0 small text-muted">Drag & drop files or <a href="#" className="text-primary">browse</a></p>
        </div>
        <ListGroup variant="flush" className="text-start">
            <ListGroup.Item className="d-flex justify-content-between align-items-center py-2 px-0 border-bottom">
                <div className="d-flex align-items-center gap-2">
                    <FileText size={16} className="text-danger" />
                    <span className="small">Blood_Test_Report.pdf</span>
                </div>
                <small className="text-muted">12 Feb 2024</small>
            </ListGroup.Item>
        </ListGroup>
    </div>
);

const PaymentsList = () => (
    <div className="table-responsive">
        <table className="table table-hover align-middle mb-0">
            <thead className="bg-light small text-muted text-uppercase">
                <tr>
                    <th className="border-0">Date</th>
                    <th className="border-0">Description</th>
                    <th className="border-0">Amount</th>
                    <th className="border-0">Status</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>15 Feb 2024</td>
                    <td>Consultation - Dr. Smith</td>
                    <td className="fw-bold">$50.00</td>
                    <td><Badge bg="success" bg-opacity="10" className="text-success bg-opacity-25">Paid</Badge></td>
                </tr>
                <tr>
                    <td>10 Jan 2024</td>
                    <td>Lab Test</td>
                    <td className="fw-bold">$120.00</td>
                    <td><Badge bg="success" bg-opacity="10" className="text-success bg-opacity-25">Paid</Badge></td>
                </tr>
                <tr>
                    <td>17 Feb 2024</td>
                    <td>Consultation - Pending</td>
                    <td className="fw-bold">$500.00</td>
                    <td>
                        <Button
                            size="sm"
                            variant="primary"
                            className="py-0 px-2 rounded-pill"
                            style={{ fontSize: "12px" }}
                            onClick={() => window.location.href = '/payment'}
                        >
                            Pay Now
                        </Button>
                    </td>
                </tr>
            </tbody>
        </table>
    </div>
);


const PatientDashboard = () => {
    const { currentUser } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();

    const getActiveTab = () => {
        const path = location.pathname;
        if (path.endsWith("/appointments")) return "upcoming";
        if (path.endsWith("/book")) return "book";
        if (path.endsWith("/prescriptions")) return "prescriptions";
        if (path.endsWith("/records")) return "records";
        if (path.endsWith("/payments")) return "payments";
        if (path.endsWith("/messages")) return "messages";
        return "upcoming";
    };

    const [activeTab, setActiveTab] = useState(getActiveTab());
    const [stats, setStats] = useState(null);
    const [healthTip, setHealthTip] = useState({
        title: "Daily Health Tip",
        tip: "Loading your daily tip...",
        detailedAdvice: ""
    });
    const [showTipModal, setShowTipModal] = useState(false);


    const [loading, setLoading] = useState(true);
    const [appointments, setAppointments] = useState([]);
    const [showChat, setShowChat] = useState(false);
    const [activeRecipient, setActiveRecipient] = useState(null);

    const [showReviewModal, setShowReviewModal] = useState(false);
    const [selectedAppointment, setSelectedAppointment] = useState(null);

    const handleOpenChat = (provider) => {
        console.log("Opening chat with:", provider);
        setActiveRecipient(provider);
        setShowChat(true);
    };

    const handleOpenReview = (appointment) => {
        setSelectedAppointment(appointment);
        setShowReviewModal(true);
    };


    useEffect(() => {
        setActiveTab(getActiveTab());
    }, [location]);

    const handleTabSelect = (key) => {
        setActiveTab(key);
        const basePath = "/dashboard/patient";
        let newPath = basePath;
        if (key === "upcoming") newPath += "/appointments";
        else if (key === "book") newPath += "/book";
        else if (key === "prescriptions") newPath += "/prescriptions";
        else if (key === "records") newPath += "/records";
        else if (key === "payments") newPath += "/payments";
        else if (key === "messages") newPath += "/messages";

        if (location.pathname !== newPath) {
            navigate(newPath);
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
                setAppointments(aptRes.data);

                try {
                    const tipRes = await AIService.getDailyHealthTip();
                    if (tipRes.data) {
                        setHealthTip(tipRes.data);
                    }
                } catch (tipError) {
                    console.error("Error fetching health tip:", tipError);
                    // Fallback tip if AI service fails
                    setHealthTip({
                        title: "Daily Health Tip",
                        tip: "Walking 30 minutes a day can reduce the risk of heart disease by 40%.",
                        detailedAdvice: "Regular physical activity is one of the most important things you can do for your health. It can help you manage your weight, reduce your risk of disease, and strengthen your bones and muscles. Brisk walking is an excellent way to start!"
                    });
                }

            } catch (error) {

                console.error("Error fetching patient dashboard data:", error);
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
        <DashboardLayout role="patient" onChatSelect={handleOpenChat} currentUser={currentUser}>
            {/* Header */}
            <div className="mb-4">
                <h3 className="fw-bold mb-1">Hello, {currentUser.username}! 👋</h3>
                <p className="text-muted">Here's your health overview for today.</p>
            </div>

            {/* Overview Cards */}
            <Row className="mb-4 g-3">
                <Col md={3}>
                    <StatCard
                        icon={<Calendar size={24} />}
                        title="Upcoming"
                        value={appointments.filter(a => a.status === 'CONFIRMED' || a.status === 'PENDING').length}
                        subtext="Appointments"
                        color="primary"
                    />
                </Col>
                <Col md={3}>
                    <StatCard
                        icon={<Activity size={24} />}
                        title="Completed"
                        value={stats?.totalAppointments || 0}
                        subtext="Consultations"
                        color="success"
                    />
                </Col>
                <Col md={3}>
                    <StatCard
                        icon={<CreditCard size={24} />}
                        title="Pending Bills"
                        value="$500.00"
                        subtext="1 Pending"
                        color="warning"
                    />
                </Col>
                <Col md={3}>
                    <StatCard
                        icon={<MessageSquare size={24} />}
                        title="Messages"
                        value="2"
                        subtext="Unread conversations"
                        color="info"
                    />
                </Col>
            </Row>

            <Row>
                <Col lg={8}>
                    {/* Quick Actions */}
                    <div className="mb-4">
                        <h6 className="fw-bold mb-3 text-uppercase small text-muted">Quick Actions</h6>
                        <Row className="g-3">
                            <Col xs={6} md={3}>
                                <QuickActionButton icon={<Plus size={24} />} label="Book New" color="primary" onClick={() => document.getElementById('book-apt-tab').click()} />
                            </Col>
                            <Col xs={6} md={3}>
                                <QuickActionButton icon={<Video size={24} />} label="Join Call" color="success" onClick={() => { }} />
                            </Col>
                            <Col xs={6} md={3}>
                                <QuickActionButton icon={<FileText size={24} />} label="Upload Report" color="warning" onClick={() => { }} />
                            </Col>
                            <Col xs={6} md={3}>
                                <QuickActionButton icon={<Phone size={24} />} label="Emergency" color="danger" onClick={() => alert("Calling Emergency Services...")} />
                            </Col>
                        </Row>
                    </div>

                    {/* Main Content Tabs */}
                    <Card className="shadow-sm border-0 mb-4 bg-white rounded-4 overflow-hidden">
                        <Card.Header className="bg-white border-bottom py-3 px-4">
                            <h5 className="mb-0 fw-bold">My Health Hub</h5>
                        </Card.Header>
                        <Card.Body className="p-0">
                            <Tabs
                                activeKey={activeTab}
                                onSelect={handleTabSelect}
                                id="patient-dashboard-tabs"
                                className="custom-tabs px-4 pt-3 border-bottom-0"
                            >

                                <Tab eventKey="upcoming" title="Appointments">
                                    <div className="p-4">
                                        <AppointmentList appointments={appointments} onChat={handleOpenChat} onRate={handleOpenReview} />
                                    </div>
                                </Tab>

                                <Tab eventKey="book" title="Book New" id="book-apt-tab">
                                    <div className="p-4">
                                        <BookAppointment />
                                    </div>
                                </Tab>
                                <Tab eventKey="prescriptions" title="Prescriptions">
                                    <div className="p-4">
                                        <PrescriptionsList />
                                    </div>
                                </Tab>
                                <Tab eventKey="records" title="Medical Records">
                                    <div className="p-4">
                                        <MedicalRecordsList />
                                    </div>
                                </Tab>
                                <Tab eventKey="payments" title="Payments">
                                    <div className="p-4">
                                        <PaymentsList />
                                    </div>
                                </Tab>
                                <Tab eventKey="messages" title="Messages">
                                    <div className="p-4 text-center">
                                        <div className="p-5 bg-light rounded-4 border border-dashed">
                                            <MessageSquare size={48} className="text-muted mb-3 opacity-50" />
                                            <h6 className="fw-bold">Messages Hub</h6>
                                            <p className="text-muted small mb-0">Use the right panel to start a conversation with your provider.</p>
                                        </div>
                                    </div>
                                </Tab>
                            </Tabs>

                        </Card.Body>
                    </Card>
                </Col>

                <Col lg={4}>
                    <Card className="shadow-sm border-0 bg-primary text-white mb-4 rounded-4 position-relative overflow-hidden">
                        <div className="position-absolute top-0 end-0 opacity-10 translate-middle-y me-n3 mt-n3" style={{ fontSize: "10rem" }}>
                            <Activity />
                        </div>
                        <Card.Body className="p-4 position-relative">
                            <h5 className="fw-bold mb-3">{healthTip.title}</h5>
                            <p className="mb-0 text-white-50">"{healthTip.tip}"</p>
                            <Button variant="white" size="sm" className="mt-3 text-primary fw-bold rounded-pill px-3" onClick={() => setShowTipModal(true)}>Read More</Button>
                        </Card.Body>
                    </Card>

                    <Modal show={showTipModal} onHide={() => setShowTipModal(false)} centered size="lg">
                        <Modal.Header closeButton className="border-0 pb-0">
                            <Modal.Title className="fw-bold text-primary">
                                <Activity className="me-2" /> {healthTip.title}
                            </Modal.Title>
                        </Modal.Header>
                        <Modal.Body className="p-4">
                            <div className="bg-primary bg-opacity-10 p-4 rounded-4 mb-4">
                                <h5 className="fw-bold text-primary mb-2">Daily Summary</h5>
                                <p className="mb-0 lead">"{healthTip.tip}"</p>
                            </div>
                            <h6 className="fw-bold mb-3">AI Recommendations & Advice</h6>
                            <p className="text-muted" style={{ lineHeight: '1.8' }}>
                                {healthTip.detailedAdvice}
                            </p>
                            <div className="mt-4 p-3 bg-light rounded-3 small text-muted">
                                <Activity size={14} className="me-2" />
                                This tip is generated by our AI health engine based on general wellness practices.
                            </div>
                        </Modal.Body>
                        <Modal.Footer className="border-0 pt-0">
                            <Button variant="primary" className="rounded-pill px-4" onClick={() => setShowTipModal(false)}>Got it!</Button>
                        </Modal.Footer>
                    </Modal>


                    <div className="mb-4">
                        <SymptomChat />
                    </div>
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
            {/* Review Modal */}
            <ReviewModal
                show={showReviewModal}
                onHide={() => setShowReviewModal(false)}
                appointment={selectedAppointment}
                onSubmit={() => {
                    // Refresh data or show success message
                    alert("Thank you for your feedback!");
                }}
            />
        </DashboardLayout>
    );
};


export default PatientDashboard;
