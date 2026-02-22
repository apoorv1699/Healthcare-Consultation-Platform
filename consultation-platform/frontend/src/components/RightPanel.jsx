import React, { useState, useEffect, useContext } from "react";
import { Bell, MessageCircle, AlertCircle, CheckCircle } from "lucide-react";
import { Card, Badge, ListGroup } from "react-bootstrap";
import { AuthContext } from "../context/AuthContext";
import ChatService from "../services/chat.service";

const RightPanel = ({ onSelectChat }) => {
    const { currentUser } = useContext(AuthContext);
    const [messages, setMessages] = useState([]);

    // Mock Notifications
    const notifications = [
        { id: 1, type: "success", text: "Appointment Confirmed", time: "2 min ago", icon: <CheckCircle size={16} className="text-success" /> },
        { id: 2, type: "info", text: "New Health Tip Available", time: "1 hr ago", icon: <AlertCircle size={16} className="text-info" /> },
        { id: 3, type: "warning", text: "Complete your profile", time: "2 days ago", icon: <AlertCircle size={16} className="text-warning" /> },
    ];

    useEffect(() => {
        if (currentUser) {
            ChatService.getConversations(currentUser.id)
                .then(response => {
                    setMessages(response.data);
                })
                .catch(error => {
                    console.error("Error fetching conversations:", error);
                });
        }
    }, [currentUser]);

    const formatTime = (isoString) => {
        if (!isoString) return "";
        const date = new Date(isoString);
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    return (
        <div className="bg-theme-surface border-start border-theme h-100 d-none d-xl-block" style={{ width: "300px", position: "fixed", right: 0, top: 0, zIndex: 1000, overflowY: "auto" }}>
            <div className="p-4">
                {/* Header */}
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h6 className="fw-bold mb-0">Notifications</h6>
                    <Badge bg="danger" pill>3</Badge>
                </div>

                {/* Notifications List */}
                <div className="mb-4">
                    {notifications.map((notif) => (
                        <div key={notif.id} className="d-flex align-items-start gap-3 mb-3 pb-3 border-bottom">
                            <div className="mt-1">{notif.icon}</div>
                            <div>
                                <p className="mb-0 small fw-medium text-dark">{notif.text}</p>
                                <span className="text-muted" style={{ fontSize: "11px" }}>{notif.time}</span>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Messages Section */}
                <div className="d-flex justify-content-between align-items-center mb-3">
                    <h6 className="fw-bold mb-0">Messages</h6>
                    <MessageCircle size={18} className="text-primary" />
                </div>

                <ListGroup variant="flush">
                    {messages.length === 0 ? (
                        <p className="text-muted small text-center">No recent messages.</p>
                    ) : (
                        messages.map((msg, idx) => (
                            <ListGroup.Item
                                key={idx}
                                className="px-0 border-0 d-flex align-items-center gap-3 cursor-pointer hover-bg-light"
                                style={{ cursor: "pointer" }}
                                onClick={() => onSelectChat && onSelectChat({ id: msg.recipientId, username: msg.recipientName })}
                            >
                                <div className="position-relative">
                                    <div className="bg-secondary bg-opacity-25 rounded-circle d-flex align-items-center justify-content-center fw-bold text-secondary" style={{ width: 40, height: 40 }}>
                                        {msg.recipientName ? msg.recipientName.charAt(0) : "?"}
                                    </div>
                                    {/* Unread badge can be implemented based on msg.unreadCount */}
                                </div>
                                <div className="flex-grow-1">
                                    <div className="d-flex justify-content-between align-items-center">
                                        <h6 className="mb-0 small fw-bold">{msg.recipientName || "Unknown"}</h6>
                                        <span className="text-muted" style={{ fontSize: "10px" }}>{formatTime(msg.timestamp)}</span>
                                    </div>
                                    <p className="mb-0 text-muted text-truncate w-100" style={{ fontSize: "12px", maxWidth: "150px" }}>{msg.lastMessage}</p>
                                </div>
                            </ListGroup.Item>
                        ))
                    )}
                </ListGroup>
            </div>
        </div>
    );
};

export default RightPanel;
