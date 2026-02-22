import React, { useState, useEffect } from "react";
import AppointmentService from "../services/appointment.service";
import UserService from "../services/user.service";
import { Form, Button, Card, Row, Col, Alert, ListGroup, Badge } from "react-bootstrap";
import { Calendar, Clock, User, CheckCircle } from "lucide-react";

const BookAppointment = () => {
    const [providers, setProviders] = useState([]);
    const [selectedProvider, setSelectedProvider] = useState(null);
    const [availabilities, setAvailabilities] = useState([]);
    const [selectedAvailability, setSelectedAvailability] = useState(null);
    const [reason, setReason] = useState("");
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        UserService.getProviders()
            .then((response) => {
                setProviders(response.data);
            })
            .catch((error) => {
                console.error("Error fetching providers", error);
            });
    }, []);

    const handleProviderSelect = (providerId) => {
        const provider = providers.find(p => p.id === parseInt(providerId));
        setSelectedProvider(provider);
        setSelectedAvailability(null);
        setAvailabilities([]);

        if (provider) {
            AppointmentService.getProviderAvailability(provider.id)
                .then((response) => {
                    setAvailabilities(response.data);
                })
                .catch((error) => {
                    console.error("Error fetching availability", error);
                });
        }
    };

    const handleBook = (e) => {
        e.preventDefault();
        setMessage("");
        setError("");

        if (!selectedProvider || !selectedAvailability) {
            setError("Please select a doctor and a time slot.");
            return;
        }

        AppointmentService.bookAppointment(
            selectedProvider.id,
            selectedAvailability.id,
            selectedAvailability.startTime, // Sending start time as confirmation (backend can rely on ID)
            reason
        ).then((response) => {
            setMessage(response.data.message);
            // Refresh availability
            handleProviderSelect(selectedProvider.id);
            setReason("");
            setSelectedAvailability(null);
        }).catch((error) => {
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
                    <Calendar size={20} className="me-2 text-primary" />
                    Book an Appointment
                </h5>
            </Card.Header>
            <Card.Body>
                {message && <Alert variant="success">{message}</Alert>}
                {error && <Alert variant="danger">{error}</Alert>}

                <Form onSubmit={handleBook}>
                    <Form.Group className="mb-4">
                        <Form.Label>Select Doctor</Form.Label>
                        <Form.Select
                            onChange={(e) => handleProviderSelect(e.target.value)}
                            value={selectedProvider ? selectedProvider.id : ""}
                        >
                            <option value="">-- Choose a Specialist --</option>
                            {providers.map((provider) => (
                                <option key={provider.id} value={provider.id}>
                                    Dr. {provider.username} {provider.specialization ? `- ${provider.specialization}` : ""}
                                </option>
                            ))}
                        </Form.Select>
                    </Form.Group>

                    {selectedProvider && (
                        <div className="mb-4">
                            <h6 className="fw-bold mb-3">Available Slots</h6>
                            {availabilities.length === 0 ? (
                                <p className="text-muted">No available slots found for this doctor.</p>
                            ) : (
                                <ListGroup>
                                    {availabilities.map((slot) => (
                                        <ListGroup.Item
                                            key={slot.id}
                                            action
                                            active={selectedAvailability && selectedAvailability.id === slot.id}
                                            onClick={() => setSelectedAvailability(slot)}
                                            className="d-flex justify-content-between align-items-center"
                                        >
                                            <div>
                                                <Clock size={16} className="me-2" />
                                                {new Date(slot.startTime).toLocaleString()} - {new Date(slot.endTime).toLocaleTimeString()}
                                            </div>
                                            {selectedAvailability && selectedAvailability.id === slot.id && <CheckCircle size={16} />}
                                        </ListGroup.Item>
                                    ))}
                                </ListGroup>
                            )}
                        </div>
                    )}

                    {selectedAvailability && (
                        <Form.Group className="mb-4">
                            <Form.Label>Reason for Visit</Form.Label>
                            <Form.Control
                                as="textarea"
                                rows={3}
                                value={reason}
                                onChange={(e) => setReason(e.target.value)}
                                placeholder="Briefly describe your symptoms or reason for consultation..."
                                required
                            />
                        </Form.Group>
                    )}

                    <Button
                        variant="primary"
                        type="submit"
                        disabled={!selectedAvailability}
                        className="w-100"
                    >
                        Confirm Booking
                    </Button>
                </Form>
            </Card.Body>
        </Card>
    );
};

export default BookAppointment;
