import React, { useState } from 'react';
import { Card, Form, Button, ListGroup } from 'react-bootstrap';
import { Send, Bot } from 'lucide-react';
import { Link } from 'react-router-dom';

// Mock doctor database (simulated)
const DOCTORS = [
    { id: 1, name: "Dr. Smith", specialty: "Cardiologist" },
    { id: 2, name: "Dr. Ayesha", specialty: "Dermatologist" },
    { id: 3, name: "Dr. John", specialty: "Neurologist" },
    { id: 4, name: "Dr. Emily", specialty: "General Physician" },
];

const KEYWORD_MAP = {
    "heart": "Cardiologist",
    "chest": "Cardiologist",
    "skin": "Dermatologist",
    "rash": "Dermatologist",
    "headache": "Neurologist",
    "fever": "General Physician",
    "cold": "General Physician"
};

const SymptomChat = () => {
    const [messages, setMessages] = useState([
        { text: "Hello! Describe your symptoms, and I'll suggest a specialist.", sender: "bot" }
    ]);
    const [input, setInput] = useState("");
    const [recommendedDoctors, setRecommendedDoctors] = useState([]);

    const handleSend = () => {
        if (!input.trim()) return;

        const userMsg = { text: input, sender: "user" };
        setMessages(prev => [...prev, userMsg]);

        // Simple Analysis
        const words = input.toLowerCase().split(" ");
        let foundSpecialty = null;

        for (let word of words) {
            if (KEYWORD_MAP[word]) {
                foundSpecialty = KEYWORD_MAP[word];
                break;
            }
        }

        setTimeout(() => {
            let botText = "I'm not sure based on that. Try 'headache', 'fever', or 'rash'.";
            if (foundSpecialty) {
                botText = `Based on your symptoms, I recommend seeing a **${foundSpecialty}**. Here are some doctors:`;
                const recs = DOCTORS.filter(d => d.specialty === foundSpecialty);
                setRecommendedDoctors(recs);
            } else {
                setRecommendedDoctors([]);
            }

            setMessages(prev => [...prev, { text: botText, sender: "bot" }]);
        }, 500);

        setInput("");
    };

    return (
        <Card className="shadow-sm border-0 mb-4" style={{ height: "400px" }}>
            <Card.Header className="bg-primary text-white d-flex align-items-center">
                <Bot size={20} className="me-2" /> AI Symptom Checker
            </Card.Header>
            <Card.Body className="d-flex flex-column bg-light">
                <div className="flex-grow-1 overflow-auto mb-3 pe-2">
                    {messages.map((msg, idx) => (
                        <div key={idx} className={`d-flex mb-2 ${msg.sender === "user" ? "justify-content-end" : "justify-content-start"}`}>
                            <div className={`p-2 rounded ${msg.sender === "user" ? "bg-primary text-white" : "bg-white border"}`} style={{ maxWidth: "80%" }}>
                                {msg.text}
                            </div>
                        </div>
                    ))}
                    {recommendedDoctors.length > 0 && (
                        <div className="mt-2">
                            {recommendedDoctors.map(doc => (
                                <Card key={doc.id} className="mb-1 border-0 shadow-sm p-2">
                                    <div className="d-flex justify-content-between align-items-center">
                                        <small className="fw-bold">{doc.name} ({doc.specialty})</small>
                                        <Button as={Link} to="/dashboard/patient" variant="outline-primary" size="sm" className="py-0" style={{ fontSize: "10px" }}>Book</Button>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    )}
                </div>
                <div className="d-flex gap-2">
                    <Form.Control
                        placeholder="E.g., I have a headache..."
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                    />
                    <Button variant="primary" onClick={handleSend}><Send size={18} /></Button>
                </div>
            </Card.Body>
        </Card>
    );
};

export default SymptomChat;
