import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { Navigate } from "react-router-dom";
import { Container, Card, ListGroup, Badge, Row, Col, Button, Spinner } from "react-bootstrap";
import { User, Mail, Shield, Briefcase, Star, Edit, Image as ImageIcon } from "lucide-react";
import UserService from "../services/user.service";
import EditProfileModal from "./EditProfileModal";

const Profile = () => {
    const { currentUser } = useContext(AuthContext);
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [showEditModal, setShowEditModal] = useState(false);

    const fetchProfile = async () => {
        try {
            const response = await UserService.getMyProfile();
            setProfile(response.data);
        } catch (error) {
            console.error("Error fetching profile", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (currentUser) {
            fetchProfile();
        }
    }, [currentUser]);

    if (!currentUser) {
        return <Navigate to="/login" />;
    }

    if (loading) {
        return (
            <div className="min-vh-100 d-flex align-items-center justify-content-center">
                <Spinner animation="border" variant="primary" />
            </div>
        );
    }

    return (
        <div className="min-vh-100 bg-light py-5">
            <Container>
                <Row className="justify-content-center">
                    <Col md={8} lg={6}>
                        <Card className="border-0 shadow-sm rounded-4 overflow-hidden">
                            <div className="bg-gradient-primary-soft p-4 text-center">
                                <div className="position-relative d-inline-block mx-auto mb-3">
                                    {profile?.profilePhotoUrl ? (
                                        <img
                                            src={profile.profilePhotoUrl}
                                            alt={profile.username}
                                            className="rounded-circle object-fit-cover border border-4 border-white shadow-sm"
                                            style={{ width: 120, height: 120 }}
                                        />
                                    ) : (
                                        <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center border border-4 border-white shadow-sm" style={{ width: 120, height: 120, fontSize: '3rem' }}>
                                            {profile?.username?.charAt(0).toUpperCase()}
                                        </div>
                                    )}
                                    <Button
                                        variant="light"
                                        size="sm"
                                        className="position-absolute bottom-0 end-0 rounded-circle shadow-sm border"
                                        style={{ width: 32, height: 32, padding: 0 }}
                                        onClick={() => setShowEditModal(true)}
                                    >
                                        <Edit size={14} />
                                    </Button>
                                </div>
                                <h2 className="fw-bold mb-1">{profile?.username}</h2>
                                <p className="text-muted mb-2">{profile?.email}</p>
                                <div className="d-flex justify-content-center gap-2 mb-3">
                                    {profile?.roles &&
                                        profile.roles.map((role, index) => (
                                            <Badge key={index} bg="info" className="text-dark">
                                                {role}
                                            </Badge>
                                        ))}
                                </div>
                            </div>

                            <Card.Body className="p-4 px-md-5">
                                <div className="d-flex justify-content-between align-items-center mb-4">
                                    <h5 className="fw-bold mb-0">Profile Details</h5>
                                    <Button variant="outline-primary" size="sm" onClick={() => setShowEditModal(true)}>
                                        Edit Profile
                                    </Button>
                                </div>

                                <ListGroup variant="flush">
                                    <ListGroup.Item className="py-3 bg-transparent px-0 border-bottom">
                                        <div className="d-flex align-items-center mb-1">
                                            <Briefcase size={18} className="text-muted me-2" />
                                            <span className="text-muted small text-uppercase">Specialization</span>
                                        </div>
                                        <div className="ps-4 ms-2 fw-medium text-dark">
                                            {profile?.specialization || <span className="text-muted fst-italic">Not specified</span>}
                                        </div>
                                    </ListGroup.Item>

                                    <ListGroup.Item className="py-3 bg-transparent px-0 border-bottom">
                                        <div className="d-flex align-items-center mb-1">
                                            <Star size={18} className="text-muted me-2" />
                                            <span className="text-muted small text-uppercase">Skills</span>
                                        </div>
                                        <div className="ps-4 ms-2">
                                            {profile?.skills && profile.skills.length > 0 ? (
                                                <div className="d-flex flex-wrap gap-2">
                                                    {profile.skills.map((skill, index) => (
                                                        <Badge key={index} bg="light" text="dark" className="border">
                                                            {skill}
                                                        </Badge>
                                                    ))}
                                                </div>
                                            ) : (
                                                <span className="text-muted fst-italic">No skills added</span>
                                            )}
                                        </div>
                                    </ListGroup.Item>

                                    {profile?.rating !== undefined && profile?.rating > 0 && (
                                        <ListGroup.Item className="py-3 bg-transparent px-0 border-bottom">
                                            <div className="d-flex align-items-center mb-1">
                                                <Star size={18} className="text-warning me-2" fill="currentColor" />
                                                <span className="text-muted small text-uppercase">Rating</span>
                                            </div>
                                            <div className="ps-4 ms-2 fw-bold text-dark d-flex align-items-center">
                                                {profile.rating.toFixed(1)} <span className="text-muted fw-normal ms-1">/ 5.0</span>
                                            </div>
                                        </ListGroup.Item>
                                    )}

                                    <ListGroup.Item className="py-3 bg-transparent px-0">
                                        <div className="d-flex align-items-center mb-1">
                                            <Shield size={18} className="text-muted me-2" />
                                            <span className="text-muted small text-uppercase">User ID</span>
                                        </div>
                                        <div className="ps-4 ms-2 fw-medium text-dark">
                                            {profile?.id}
                                        </div>
                                    </ListGroup.Item>
                                </ListGroup>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>

            {profile && (
                <EditProfileModal
                    show={showEditModal}
                    handleClose={() => setShowEditModal(false)}
                    profile={profile}
                    onUpdate={fetchProfile}
                />
            )}
        </div>
    );
};

export default Profile;
