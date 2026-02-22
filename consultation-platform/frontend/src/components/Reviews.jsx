import React, { useState } from "react";
import { Card, Badge, Row, Col, ProgressBar } from "react-bootstrap";
import { Star, ThumbsUp } from "lucide-react";
import DashboardLayout from "./DashboardLayout";

const Reviews = () => {
    const [reviews] = useState([
        { id: 1, name: "Sarah Johnson", rating: 5, date: "2 days ago", comment: "Dr. Smith was incredibly attentive and helpful. solved my issue quickly!", helpful: 12 },
        { id: 2, name: "Mark Wilson", rating: 4, date: "1 week ago", comment: "Great consultation, but the wait time was a bit long.", helpful: 3 },
        { id: 3, name: "Emma Davis", rating: 5, date: "2 weeks ago", comment: "Very professional and knowledgeable. Highly recommended!", helpful: 8 },
    ]);

    return (
        <DashboardLayout role="doctor">
            <div className="p-4">
                <h3 className="fw-bold mb-4 text-theme-primary">Patient Reviews</h3>

                <Row className="g-4">
                    <Col lg={4}>
                        <Card className="border-0 shadow-sm bg-theme-surface p-4 rounded-4 h-100">
                            <div className="text-center mb-4">
                                <h1 className="display-1 fw-bold text-warning mb-0">4.8</h1>
                                <div className="d-flex justify-content-center text-warning mb-2">
                                    {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={24} fill="currentColor" />)}
                                </div>
                                <p className="text-muted">Based on 124 reviews</p>
                            </div>

                            <div className="d-flex flex-column gap-2">
                                {[5, 4, 3, 2, 1].map((star) => (
                                    <div key={star} className="d-flex align-items-center gap-3">
                                        <span className="fw-bold small text-theme-primary" style={{ width: 20 }}>{star}</span>
                                        <Star size={14} className="text-warning" fill="currentColor" />
                                        <ProgressBar now={star === 5 ? 70 : star === 4 ? 20 : 5} className="flex-grow-1" style={{ height: 6 }} variant="warning" />
                                        <span className="small text-muted text-end" style={{ width: 30 }}>{star === 5 ? '70%' : star === 4 ? '20%' : '5%'}</span>
                                    </div>
                                ))}
                            </div>
                        </Card>
                    </Col>

                    <Col lg={8}>
                        <div className="d-flex flex-column gap-3">
                            {reviews.map((review) => (
                                <Card key={review.id} className="border-0 shadow-sm bg-theme-surface">
                                    <Card.Body className="p-4">
                                        <div className="d-flex justify-content-between mb-2">
                                            <div className="d-flex align-items-center gap-2">
                                                <div className="bg-secondary bg-opacity-25 rounded-circle d-flex align-items-center justify-content-center fw-bold text-secondary" style={{ width: 40, height: 40 }}>
                                                    {review.name.charAt(0)}
                                                </div>
                                                <div>
                                                    <h6 className="fw-bold mb-0 text-theme-primary">{review.name}</h6>
                                                    <small className="text-muted">{review.date}</small>
                                                </div>
                                            </div>
                                            <Badge bg="light" text="dark" className="d-flex align-items-center gap-1 h-50">
                                                <Star size={12} className="text-warning" fill="currentColor" /> {review.rating}.0
                                            </Badge>
                                        </div>
                                        <p className="text-theme-secondary mb-3">{review.comment}</p>
                                        <div className="d-flex align-items-center text-muted small cursor-pointer">
                                            <ThumbsUp size={14} className="me-1" /> Helpful ({review.helpful})
                                        </div>
                                    </Card.Body>
                                </Card>
                            ))}
                        </div>
                    </Col>
                </Row>
            </div>
        </DashboardLayout>
    );
};

export default Reviews;
