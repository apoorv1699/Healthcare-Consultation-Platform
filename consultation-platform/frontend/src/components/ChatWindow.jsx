import React, { useState, useEffect, useRef } from "react";
import { Client } from "@stomp/stompjs";
import SockJS from "sockjs-client";
import { Card, Form, Button, ListGroup, Badge, Spinner } from "react-bootstrap";
import { Send, MessageCircle, X } from "lucide-react";
import ChatService from "../services/chat.service";

const ChatWindow = ({ currentUser, recipientId, recipientName, onClose }) => {
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState("");
    const [stompClient, setStompClient] = useState(null);
    const [connected, setConnected] = useState(false);
    const messagesEndRef = useRef(null);

    useEffect(() => {
        // Fetch history
        if (currentUser && recipientId) {
            console.log(`ChatWindow mounted. User: ${currentUser.id}, Recipient: ${recipientId}`);
            ChatService.getChatHistory(currentUser.id, recipientId).then((response) => {
                setMessages(response.data);
                scrollToBottom();
            });
        }

        // WebSocket Connection
        const socket = new SockJS("http://localhost:8081/ws");
        const client = new Client({
            webSocketFactory: () => socket,
            debug: (str) => {
                console.log(str);
            },
            onConnect: () => {
                console.log("WebSocket connected successfully.");
                setConnected(true);
                // Subscribe to user-specific queue
                const subscribePath = `/topic/messages/${currentUser.id}`;
                console.log("Subscribing to:", subscribePath);

                client.subscribe(subscribePath, (msg) => {
                    console.log("Received message:", msg.body);
                    const notification = JSON.parse(msg.body);
                    // In a real app, we might fetch the full message or the notification might contain it.
                    // For now, let's assume we re-fetch history or append if payload has content.
                    // Since our backend ChatNotification doesn't have content, let's just re-fetch for simplicity or 
                    // ideally, the backend should send the full message in a different topic or this one.
                    // Let's just fetch history again to sync for now to be safe.
                    ChatService.getChatHistory(currentUser.id, recipientId).then((response) => {
                        setMessages(response.data);
                        scrollToBottom();
                    });
                });
            },
            onStompError: (frame) => {
                console.error("Broker reported error: " + frame.headers["message"]);
                console.error("Additional details: " + frame.body);
            },
            onWebSocketError: (error) => {
                console.error("WebSocket error:", error);
            },
        });

        client.activate();
        setStompClient(client);

        return () => {
            if (client) client.deactivate();
        };
    }, [currentUser, recipientId]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    const handleSendMessage = (e) => {
        e.preventDefault();
        if (newMessage.trim() && stompClient && connected) {
            const chatMessage = {
                senderId: currentUser.id,
                recipientId: recipientId,
                content: newMessage,
            };

            stompClient.publish({
                destination: "/app/chat",
                body: JSON.stringify(chatMessage),
            });

            // Optimistically add to UI
            setMessages([...messages, { ...chatMessage, status: 'DELIVERED' }]); // ID will be missing but that's ok for display
            setNewMessage("");
            scrollToBottom();
        }
    };

    return (
        <Card className="shadow border-0" style={{ width: "350px", position: "fixed", bottom: "20px", right: "320px", zIndex: 2000 }}>
            <Card.Header className="bg-primary text-white d-flex justify-content-between align-items-center py-2">
                <div className="d-flex align-items-center gap-2">
                    <MessageCircle size={18} />
                    <span className="fw-bold small">{recipientName || "Chat"}</span>
                    {connected ? <Badge bg="success" className="p-1 rounded-circle" style={{ width: 8, height: 8 }}></Badge> : <Spinner animation="grow" size="sm" variant="light" style={{ width: 8, height: 8 }} />}
                </div>
                <Button variant="link" size="sm" className="text-white p-0" onClick={onClose}>
                    <X size={18} />
                </Button>
            </Card.Header>
            <Card.Body className="p-0 d-flex flex-column" style={{ height: "300px" }}>
                <div className="flex-grow-1 overflow-auto p-3 bg-light">
                    {messages.map((msg, idx) => (
                        <div key={idx} className={`d-flex mb-2 ${msg.senderId === currentUser.id ? "justify-content-end" : "justify-content-start"}`}>
                            <div
                                className={`p-2 rounded-3 small ${msg.senderId === currentUser.id ? "bg-primary text-white" : "bg-white border"}`}
                                style={{ maxWidth: "80%" }}
                            >
                                {msg.content}
                            </div>
                        </div>
                    ))}
                    <div ref={messagesEndRef} />
                </div>
                <div className="p-2 border-top bg-white">
                    <Form onSubmit={handleSendMessage} className="d-flex gap-2">
                        <Form.Control
                            size="sm"
                            type="text"
                            placeholder="Type a message..."
                            value={newMessage}
                            onChange={(e) => setNewMessage(e.target.value)}
                            className="rounded-pill bg-light border-0"
                        />
                        <Button type="submit" variant="primary" size="sm" className="rounded-circle d-flex align-items-center justify-content-center" style={{ width: 32, height: 32 }} disabled={!connected}>
                            <Send size={14} />
                        </Button>
                    </Form>
                </div>
            </Card.Body>
        </Card>
    );
};

export default ChatWindow;
