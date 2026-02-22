import React, { useState, useEffect, useContext } from 'react';
import { Container, Card, Row, Col, Badge, Button } from 'react-bootstrap';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import DashboardLayout from './DashboardLayout';
import { AuthContext } from '../context/AuthContext';
import AppointmentService from '../services/appointment.service';

const SchedulePage = () => {
    const { currentUser } = useContext(AuthContext);
    const [events, setEvents] = useState([]);

    useEffect(() => {
        if (currentUser) {
            fetchAppointments();
        }
    }, [currentUser]);

    const fetchAppointments = async () => {
        try {
            const res = await AppointmentService.getMyAppointments();
            const formattedEvents = res.data.map(apt => ({
                id: apt.id,
                title: apt.patient ? apt.patient.username : "Booked",
                start: apt.appointmentTime,
                end: new Date(new Date(apt.appointmentTime).getTime() + 60 * 60 * 1000).toISOString(), // Assume 1 hr
                backgroundColor: apt.status === "CONFIRMED" ? "#198754" : "#ffc107",
                borderColor: apt.status === "CONFIRMED" ? "#198754" : "#ffc107",
                textColor: apt.status === "CONFIRMED" ? "#fff" : "#000"
            }));
            setEvents(formattedEvents);
        } catch (err) {
            console.error("Failed to load schedule", err);
        }
    };

    return (
        <DashboardLayout role="doctor">
            <h3 className="fw-bold mb-4">My Schedule</h3>
            <Card className="shadow-sm border-0">
                <Card.Body>
                    <FullCalendar
                        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
                        initialView="timeGridWeek" // Default view
                        headerToolbar={{
                            left: 'prev,next today',
                            center: 'title',
                            right: 'dayGridMonth,timeGridWeek,timeGridDay'
                        }}
                        events={events}
                        height="auto"
                        slotMinTime="08:00:00"
                        slotMaxTime="20:00:00"
                        allDaySlot={false}
                    />
                </Card.Body>
            </Card>
        </DashboardLayout>
    );
};

export default SchedulePage;
