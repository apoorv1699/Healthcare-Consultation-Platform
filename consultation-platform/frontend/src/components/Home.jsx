import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { motion } from "framer-motion";
import { Calendar, Video, MessageSquare, Shield } from "lucide-react";
import { Container, Row, Col, Button, Card } from "react-bootstrap";

const Home = () => {
    const { currentUser } = useContext(AuthContext);
    const fadeInUp = {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.6 }
    };

    const stagger = {
        animate: {
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    return (
        <div className="min-vh-100 bg-light">
            {/* Hero Section */}
            <section className="py-5 bg-gradient-primary-soft">
                <Container className="py-5">
                    <Row className="align-items-center">
                        <Col md={6} className="text-center text-md-start mb-5 mb-md-0">
                            <motion.div
                                initial={{ opacity: 0, x: -50 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8 }}
                            >
                                <h1 className="display-4 fw-bold text-dark mb-4">
                                    Expert Consultation <br />
                                    <span className="text-primary">Anytime, Anywhere</span>
                                </h1>
                                <p className="lead text-muted mb-4">
                                    Connect with top-tier professionals for health, mentorship, and technical guidance.
                                    Secure video calls, instant chat, and easy booking.
                                </p>
                                <div className="d-flex gap-3 justify-content-center justify-content-md-start">
                                    {currentUser ? (
                                        <Button
                                            as={Link}
                                            to="/dashboard"
                                            variant="primary"
                                            size="lg"
                                            className="rounded-pill px-4 py-2 shadow-sm"
                                        >
                                            Go to Dashboard
                                        </Button>
                                    ) : (
                                        <>
                                            <Button
                                                as={Link}
                                                to="/signup"
                                                variant="primary"
                                                size="lg"
                                                className="rounded-pill px-4 py-2 shadow-sm"
                                            >
                                                Get Started
                                            </Button>
                                            <Button
                                                as={Link}
                                                to="/login"
                                                variant="outline-primary"
                                                size="lg"
                                                className="rounded-pill px-4 py-2 shadow-sm bg-white"
                                            >
                                                Log In
                                            </Button>
                                        </>
                                    )}
                                </div>
                            </motion.div>
                        </Col>

                        <Col md={6} className="position-relative">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.8 }}
                            >
                                <Card className="border-0 shadow-lg p-3 rotate-2" style={{ transform: 'rotate(2deg)' }}>
                                    <Card.Body>
                                        <div className="d-flex align-items-center mb-4">
                                            <div className="bg-success bg-opacity-10 p-3 rounded-circle text-success me-3">
                                                <Video size={24} />
                                            </div>
                                            <div>
                                                <h5 className="fw-bold mb-0">Dr. Sarah Johnson</h5>
                                                <small className="text-muted">Cardiologist • Online</small>
                                            </div>
                                        </div>
                                        <div className="mb-3">
                                            <div className="progress" style={{ height: '8px' }}>
                                                <div className="progress-bar bg-light text-dark" role="progressbar" style={{ width: '75%' }}></div>
                                            </div>
                                            <div className="progress mt-2" style={{ height: '8px' }}>
                                                <div className="progress-bar bg-light text-dark" role="progressbar" style={{ width: '50%' }}></div>
                                            </div>
                                        </div>
                                        <div className="d-flex justify-content-between align-items-center mt-3">
                                            <span className="text-primary fw-medium small">Upcoming Session</span>
                                            <span className="badge bg-primary bg-opacity-10 text-primary rounded-pill px-3 py-2">Today, 2:00 PM</span>
                                        </div>
                                    </Card.Body>
                                </Card>
                            </motion.div>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* Features Section */}
            <section className="py-5 bg-white">
                <Container>
                    <motion.div
                        className="text-center mb-5"
                        variants={fadeInUp}
                        initial="initial"
                        whileInView="animate"
                        viewport={{ once: true }}
                    >
                        <h2 className="fw-bold text-dark mb-3">Why Choose Us?</h2>
                        <p className="text-muted mx-auto" style={{ maxWidth: '600px' }}>
                            We provide a seamless platform for you to connect with the best minds in the industry.
                        </p>
                    </motion.div>

                    <Row>
                        <Col md={4} className="mb-4">
                            <FeatureCard
                                icon={<Calendar size={32} className="text-primary" />}
                                title="Easy Scheduling"
                                description="Book appointments with just a few clicks. Syncs with your calendar automatically."
                            />
                        </Col>
                        <Col md={4} className="mb-4">
                            <FeatureCard
                                icon={<Shield size={32} className="text-primary" />}
                                title="Secure & Private"
                                description="Your data and video calls are encrypted. We prioritize your privacy above all."
                            />
                        </Col>
                        <Col md={4} className="mb-4">
                            <FeatureCard
                                icon={<MessageSquare size={32} className="text-primary" />}
                                title="Instant Chat"
                                description="Chat with professionals before booking to ensure they are the right fit for you."
                            />
                        </Col>
                    </Row>
                </Container>
            </section>
        </div>
    );
};

// eslint-disable-next-line react/prop-types
const FeatureCard = ({ icon, title, description }) => (
    <motion.div
        className="h-100"
        variants={{
            initial: { opacity: 0, y: 20 },
            animate: { opacity: 1, y: 0 }
        }}
    >
        <Card className="h-100 border-0 shadow-sm hover-shadow transition-all bg-light">
            <Card.Body className="p-4">
                <div className="mb-4">{icon}</div>
                <Card.Title className="fw-bold mb-3">{title}</Card.Title>
                <Card.Text className="text-muted">{description}</Card.Text>
            </Card.Body>
        </Card>
    </motion.div>
);

export default Home;
