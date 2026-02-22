import React, { useState, useEffect } from "react";
import AppointmentService from "../services/appointment.service";
import { Form, Button, Card, Container, Row, Col, Alert } from "react-bootstrap";
import { Plus, Clock } from "lucide-react";

const AvailabilityManager = () => {
    const [startTime, setStartTime] = useState("");
    const [endTime, setEndTime] = useState("");
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [availabilities, setAvailabilities] = useState([]);

    // Ideally, we'd fetch existing availability here, but for now we just show a success message
    // and maybe a list if we add a GET endpoint for the provider's own availability.

    const handleSubmit = (e) => {
        e.preventDefault();
        setMessage("");
        setError("");

        // Backend expects format "yyyy-MM-ddTHH:mm:ss" or similar ISO
        // browser datetime-local gives "yyyy-MM-ddTHH:mm", so we just append ":00" for seconds
        const formattedStart = startTime + ":00";
        const formattedEnd = endTime + ":00";

        console.log("Sending payload:", { startTime: formattedStart, endTime: formattedEnd });

        AppointmentService.addAvailability(formattedStart, formattedEnd)
            .then((response) => {
                setMessage(response.data.message);
                setStartTime("");
                setEndTime("");
            })
            .catch((error) => {
                console.error("Error adding availability:", error);
                const resMessage =
                    (error.response &&
                        error.response.data &&
                        error.response.data.message) ||
                    error.message ||
                    error.toString();
                setError(resMessage);
            });
    };

    return (
        <Card className="shadow-sm border-0">
            <Card.Header className="bg-white border-0">
                <h5 className="mb-0 fw-bold d-flex align-items-center">
                    <Clock size={20} className="me-2 text-primary" />
                    Manage Availability
                </h5>
            </Card.Header>
            <Card.Body>
                {message && <Alert variant="success">{message}</Alert>}
                {error && <Alert variant="danger">{error}</Alert>}

                <Form onSubmit={handleSubmit}>
                    <Row className="g-2">
                        <Col xs={6}>
                            <Form.Group className="mb-2">
                                <Form.Label className="small text-muted mb-1">Start Time</Form.Label>
                                <Form.Control
                                    type="datetime-local"
                                    size="sm"
                                    value={startTime}
                                    onChange={(e) => setStartTime(e.target.value)}
                                    required
                                />
                            </Form.Group>
                        </Col>
                        <Col xs={6}>
                            <Form.Group className="mb-2">
                                <Form.Label className="small text-muted mb-1">End Time</Form.Label>
                                <Form.Control
                                    type="datetime-local"
                                    size="sm"
                                    value={endTime}
                                    onChange={(e) => setEndTime(e.target.value)}
                                    required
                                />
                            </Form.Group>
                        </Col>
                        <Col xs={12} className="mt-2">
                            <Button variant="primary" type="submit" size="sm" className="w-100 d-flex align-items-center justify-content-center">
                                <Plus size={16} className="me-1" /> Add Availability
                            </Button>
                        </Col>
                    </Row>
                </Form>
            </Card.Body>
        </Card>
    );
};

export default AvailabilityManager;
