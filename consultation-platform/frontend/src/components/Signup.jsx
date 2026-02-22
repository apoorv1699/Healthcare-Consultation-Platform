import React, { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Lock, User, Mail, Briefcase, CheckCircle, Loader2 } from "lucide-react";
import { Container, Card, Form, Button, Alert } from "react-bootstrap";

const Signup = () => {
    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
        role: "user"
    });
    const [loading, setLoading] = useState(false);
    const [successful, setSuccessful] = useState(false);
    const [message, setMessage] = useState("");

    const { register } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        setMessage("");
        setSuccessful(false);
        setLoading(true);

        try {
            await register(formData.username, formData.email, formData.password, formData.role);
            setSuccessful(true);
            setMessage("Account created successfully!");
            setLoading(false);
            setTimeout(() => navigate("/login"), 2000);
        } catch (error) {
            const resMessage =
                (error.response &&
                    error.response.data &&
                    error.response.data.message) ||
                error.message ||
                error.toString();

            setMessage(resMessage);
            setSuccessful(false);
            setLoading(false);
        }
    };

    if (successful) {
        return (
            <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light px-4">
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-center"
                    style={{ maxWidth: '400px' }}
                >
                    <Card className="border-0 shadow-lg p-5 rounded-4">
                        <div className="bg-success bg-opacity-10 text-success rounded-circle d-flex align-items-center justify-content-center mx-auto mb-4" style={{ width: 64, height: 64 }}>
                            <CheckCircle size={32} />
                        </div>
                        <h2 className="h3 fw-bold text-dark mb-2">Success!</h2>
                        <p className="text-muted mb-0">Your account has been created. Redirecting to login...</p>
                    </Card>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light px-4 py-5">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="w-100"
                style={{ maxWidth: '450px' }}
            >
                <Card className="border-0 shadow-lg rounded-4 overflow-hidden">
                    <Card.Body className="p-5">
                        <div className="text-center mb-4">
                            <h2 className="fw-bold text-dark">Create Account</h2>
                            <p className="text-muted mt-2">Join our community of professionals</p>
                        </div>

                        <Form onSubmit={handleRegister}>
                            <Form.Group className="mb-3" controlId="username">
                                <Form.Label className="fw-medium small">Username</Form.Label>
                                <div className="position-relative">
                                    <div className="position-absolute top-50 start-0 translate-middle-y ps-3 text-muted">
                                        <User size={18} />
                                    </div>
                                    <Form.Control
                                        type="text"
                                        name="username"
                                        placeholder="Choose a username"
                                        value={formData.username}
                                        onChange={handleChange}
                                        required
                                        className="ps-5"
                                        style={{ height: '48px' }}
                                    />
                                </div>
                            </Form.Group>

                            <Form.Group className="mb-3" controlId="email">
                                <Form.Label className="fw-medium small">Email</Form.Label>
                                <div className="position-relative">
                                    <div className="position-absolute top-50 start-0 translate-middle-y ps-3 text-muted">
                                        <Mail size={18} />
                                    </div>
                                    <Form.Control
                                        type="email"
                                        name="email"
                                        placeholder="you@example.com"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        className="ps-5"
                                        style={{ height: '48px' }}
                                    />
                                </div>
                            </Form.Group>

                            <Form.Group className="mb-3" controlId="password">
                                <Form.Label className="fw-medium small">Password</Form.Label>
                                <div className="position-relative">
                                    <div className="position-absolute top-50 start-0 translate-middle-y ps-3 text-muted">
                                        <Lock size={18} />
                                    </div>
                                    <Form.Control
                                        type="password"
                                        name="password"
                                        placeholder="••••••••"
                                        value={formData.password}
                                        onChange={handleChange}
                                        required
                                        className="ps-5"
                                        style={{ height: '48px' }}
                                    />
                                </div>
                            </Form.Group>

                            <Form.Group className="mb-4" controlId="role">
                                <Form.Label className="fw-medium small">I am a...</Form.Label>
                                <div className="position-relative">
                                    <div className="position-absolute top-50 start-0 translate-middle-y ps-3 text-muted">
                                        <Briefcase size={18} />
                                    </div>
                                    <Form.Select
                                        name="role"
                                        value={formData.role}
                                        onChange={handleChange}
                                        className="ps-5"
                                        style={{ height: '48px' }}
                                    >
                                        <option value="user">Client / Patient (Looking for services)</option>
                                        <option value="provider">Provider / Doctor (Offering services)</option>
                                    </Form.Select>
                                </div>
                            </Form.Group>

                            {message && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                >
                                    <Alert variant={successful ? "success" : "danger"} className="py-2 text-center text-sm">
                                        {message}
                                    </Alert>
                                </motion.div>
                            )}

                            <Button
                                type="submit"
                                variant="success"
                                disabled={loading}
                                className="w-100 py-2 fw-medium d-flex align-items-center justify-content-center mt-2"
                                style={{ height: '48px' }}
                            >
                                {loading ? (
                                    <Loader2 className="animate-spin" size={20} />
                                ) : (
                                    "Create Account"
                                )}
                            </Button>
                        </Form>

                        <div className="mt-4 text-center text-sm text-muted">
                            Already have an account?{" "}
                            <Link to="/login" className="fw-medium text-decoration-none text-primary">
                                Log in
                            </Link>
                        </div>
                    </Card.Body>
                </Card>
            </motion.div>
        </div>
    );
};

export default Signup;
