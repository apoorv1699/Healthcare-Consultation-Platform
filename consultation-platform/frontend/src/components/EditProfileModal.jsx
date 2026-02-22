import React, { useState } from "react";
import { Modal, Form, Button, Alert } from "react-bootstrap";
import UserService from "../services/user.service";

const EditProfileModal = ({ show, handleClose, profile, onUpdate }) => {
    const [specialization, setSpecialization] = useState(profile.specialization || "");
    const [skills, setSkills] = useState(profile.skills ? Array.from(profile.skills).join(", ") : "");
    const [photoUrl, setPhotoUrl] = useState(profile.profilePhotoUrl || "");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage("");

        const skillsArray = skills.split(",").map(skill => skill.trim()).filter(skill => skill !== "");

        try {
            await UserService.updateProfile({
                specialization,
                skills: skillsArray,
                profilePhotoUrl: photoUrl
            });
            onUpdate(); // Refresh parent data
            handleClose();
        } catch (error) {
            setMessage("Failed to update profile.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Modal show={show} onHide={handleClose} centered>
            <Modal.Header closeButton>
                <Modal.Title>Edit Profile</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                {message && <Alert variant="danger">{message}</Alert>}
                <Form onSubmit={handleSubmit}>
                    <Form.Group className="mb-3">
                        <Form.Label>Specialization</Form.Label>
                        <Form.Control
                            type="text"
                            placeholder="e.g. Cardiologist, Software Engineer"
                            value={specialization}
                            onChange={(e) => setSpecialization(e.target.value)}
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Skills (comma separated)</Form.Label>
                        <Form.Control
                            type="text"
                            placeholder="e.g. Java, React, Surgery"
                            value={skills}
                            onChange={(e) => setSkills(e.target.value)}
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Profile Photo URL</Form.Label>
                        <Form.Control
                            type="text"
                            placeholder="https://example.com/photo.jpg"
                            value={photoUrl}
                            onChange={(e) => setPhotoUrl(e.target.value)}
                        />
                    </Form.Group>

                    <div className="d-flex justify-content-end gap-2">
                        <Button variant="secondary" onClick={handleClose}>
                            Cancel
                        </Button>
                        <Button variant="primary" type="submit" disabled={loading}>
                            {loading ? "Saving..." : "Save Changes"}
                        </Button>
                    </div>
                </Form>
            </Modal.Body>
        </Modal>
    );
};

export default EditProfileModal;
