import React, { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { motion } from "framer-motion";
import { Lock, User, ArrowRight, Loader2 } from "lucide-react";
import { Container, Card, Form, Button, Alert } from "react-bootstrap";

const Login = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    const navigate = useNavigate();
    const { login } = useContext(AuthContext);

    const handleLogin = async (e) => {
        e.preventDefault();
        setMessage("");
        setLoading(true);

        try {
            await login(username, password);
            // Nice transition before navigating
            setTimeout(() => {
                const user = JSON.parse(localStorage.getItem("user"));
                if (user && user.roles.includes("ROLE_PROVIDER")) {
                    navigate("/dashboard/doctor");
                } else {
                    navigate("/dashboard/patient");
                }
            }, 500);
        } catch (error) {
            const resMessage =
                (error.response &&
                    error.response.data &&
                    error.response.data.message) ||
                error.message ||
                error.toString();

            setLoading(false);
            setMessage(resMessage);
        }
    };

    return (
        <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light px-4">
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
                            <h2 className="fw-bold text-dark">Welcome Back</h2>
                            <p className="text-muted mt-2">Sign in to continue to your dashboard</p>
                        </div>

                        <Form onSubmit={handleLogin}>
                            <Form.Group className="mb-4" controlId="username">
                                <Form.Label className="fw-medium">Username</Form.Label>
                                <div className="position-relative">
                                    <div className="position-absolute top-50 start-0 translate-middle-y ps-3 text-muted">
                                        <User size={18} />
                                    </div>
                                    <Form.Control
                                        type="text"
                                        placeholder="Enter your username"
                                        value={username}
                                        onChange={(e) => setUsername(e.target.value)}
                                        required
                                        className="ps-5 py-2"
                                        style={{ height: '48px' }}
                                    />
                                </div>
                            </Form.Group>

                            <Form.Group className="mb-4" controlId="password">
                                <Form.Label className="fw-medium">Password</Form.Label>
                                <div className="position-relative">
                                    <div className="position-absolute top-50 start-0 translate-middle-y ps-3 text-muted">
                                        <Lock size={18} />
                                    </div>
                                    <Form.Control
                                        type="password"
                                        placeholder="••••••••"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                        className="ps-5 py-2"
                                        style={{ height: '48px' }}
                                    />
                                </div>
                            </Form.Group>

                            {message && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                >
                                    <Alert variant="danger" className="py-2 text-center text-sm">
                                        {message}
                                    </Alert>
                                </motion.div>
                            )}

                            <Button
                                type="submit"
                                variant="primary"
                                disabled={loading}
                                className="w-100 py-2 fw-medium d-flex align-items-center justify-content-center"
                                style={{ height: '48px' }}
                            >
                                {loading ? (
                                    <Loader2 className="animate-spin" size={20} />
                                ) : (
                                    <>
                                        Sign In <ArrowRight size={18} className="ms-2" />
                                    </>
                                )}
                            </Button>
                        </Form>

                        <div className="mt-4 text-center text-sm text-muted">
                            Don't have an account?{" "}
                            <Link to="/signup" className="fw-medium text-decoration-none text-primary">
                                Sign up
                            </Link>
                        </div>
                    </Card.Body>
                    <div className="bg-light p-3 text-center border-top">
                        <small className="text-muted">Protected by Consultation Platform Security</small>
                    </div>
                </Card>
            </motion.div>
        </div>
    );
};

export default Login;
