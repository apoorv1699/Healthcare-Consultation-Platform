import React, { useState, useEffect, useRef } from 'react';
import { Badge, Button, Dropdown, ListGroup } from 'react-bootstrap';
import { Bell } from 'lucide-react';
import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';
import axios from 'axios';
import UserService from '../services/user.service';

const NotificationBell = ({ currentUser }) => {
    const [notifications, setNotifications] = useState([]);
    const [unreadCount, setUnreadCount] = useState(0);

    useEffect(() => {
        if (!currentUser) return;

        // Fetch initial notifications
        const fetchNotifications = async () => {
            try {
                // Assuming we use the same axios instance or helper
                // Direct call for now
                const token = localStorage.getItem("token");
                const res = await axios.get(`http://localhost:8081/api/notifications/${currentUser.id}`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setNotifications(res.data);
                setUnreadCount(res.data.filter(n => !n.read).length);
            } catch (err) {
                console.error("Failed to fetch notifications", err);
            }
        };

        fetchNotifications();

        // WebSocket for Real-time
        const socket = new SockJS('http://localhost:8081/ws');
        const client = new Client({
            webSocketFactory: () => socket,
            onConnect: () => {
                client.subscribe(`/topic/notifications/${currentUser.id}`, (msg) => {
                    const newNotification = JSON.parse(msg.body);
                    setNotifications(prev => [newNotification, ...prev]);
                    setUnreadCount(prev => prev + 1);
                    // Optional: Show toast
                });
            }
        });

        client.activate();

        return () => {
            client.deactivate();
        };
    }, [currentUser]);

    const markAsRead = async (id) => {
        try {
            const token = localStorage.getItem("token");
            await axios.put(`http://localhost:8081/api/notifications/${id}/read`, {}, {
                headers: { Authorization: `Bearer ${token}` }
            });

            setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
            setUnreadCount(prev => Math.max(0, prev - 1));
        } catch (err) {
            console.error("Failed to mark as read", err);
        }
    };

    return (
        <Dropdown align="end">
            <Dropdown.Toggle as={Button} variant="link" className="text-secondary p-0 position-relative border-0 bg-transparent">
                <Bell size={20} />
                {unreadCount > 0 && (
                    <Badge bg="danger" pill className="position-absolute top-0 start-100 translate-middle" style={{ fontSize: '0.6rem' }}>
                        {unreadCount}
                    </Badge>
                )}
            </Dropdown.Toggle>

            <Dropdown.Menu className="shadow border-0 p-0" style={{ width: '300px', maxHeight: '400px', overflowY: 'auto' }}>
                <div className="p-2 border-bottom fw-bold bg-light small text-uppercase">Notifications</div>
                {notifications.length === 0 ? (
                    <div className="p-3 text-center text-muted small">No notifications</div>
                ) : (
                    <ListGroup variant="flush">
                        {notifications.map(notification => (
                            <ListGroup.Item key={notification.id} action onClick={() => !notification.read && markAsRead(notification.id)} className={`d-flex gap-2 align-items-start ${!notification.read ? 'bg-primary bg-opacity-10' : ''}`}>
                                <div className={`rounded-circle p-1 ${!notification.read ? 'bg-primary' : 'bg-secondary'}`} style={{ width: 8, height: 8, marginTop: 6 }}></div>
                                <div>
                                    <p className="mb-0 small">{notification.content}</p>
                                    <small className="text-muted" style={{ fontSize: '0.7rem' }}>
                                        {new Date(notification.timestamp).toLocaleString()}
                                    </small>
                                </div>
                            </ListGroup.Item>
                        ))}
                    </ListGroup>
                )}
            </Dropdown.Menu>
        </Dropdown>
    );
};

export default NotificationBell;
