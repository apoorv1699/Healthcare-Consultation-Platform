import React, { useState } from "react";
import { Table, Button, Form, InputGroup } from "react-bootstrap";
import { Search, Filter, MoreVertical, User } from "lucide-react";
import DashboardLayout from "./DashboardLayout";

const MyPatients = () => {
    // Mock data for now
    const [patients] = useState([
        { id: 1, name: "John Doe", age: 32, gender: "Male", lastVisit: "2024-02-12", condition: "Hypertension" },
        { id: 2, name: "Jane Smith", age: 28, gender: "Female", lastVisit: "2024-02-10", condition: "Migraine" },
        { id: 3, name: "Robert Brown", age: 45, gender: "Male", lastVisit: "2024-02-05", condition: "Type 2 Diabetes" },
        { id: 4, name: "Emily Davis", age: 35, gender: "Female", lastVisit: "2024-01-28", condition: "Flu" },
        { id: 5, name: "Michael Wilson", age: 50, gender: "Male", lastVisit: "2024-01-15", condition: "Back Pain" },
    ]);

    return (
        <DashboardLayout role="doctor">
            <div className="p-4">
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <div>
                        <h3 className="fw-bold text-theme-primary">My Patients</h3>
                        <p className="text-muted mb-0">Total {patients.length} patients under your care</p>
                    </div>
                    <Button variant="primary" className="rounded-pill px-4">
                        <User size={18} className="me-2" /> Add Patient
                    </Button>
                </div>

                <div className="bg-theme-surface rounded-4 shadow-sm border border-theme p-4">
                    <div className="d-flex justify-content-between mb-4">
                        <InputGroup className="w-auto">
                            <InputGroup.Text className="bg-light border-end-0">
                                <Search size={18} className="text-muted" />
                            </InputGroup.Text>
                            <Form.Control placeholder="Search patients..." className="bg-light border-start-0 ps-0" />
                        </InputGroup>
                        <Button variant="outline-secondary" className="d-flex align-items-center gap-2">
                            <Filter size={18} /> Filter
                        </Button>
                    </div>

                    <Table hover responsive className="align-middle mb-0">
                        <thead className="bg-light text-muted small text-uppercase">
                            <tr>
                                <th className="ps-4 py-3 border-0 rounded-start">Name</th>
                                <th className="py-3 border-0">Age / Gender</th>
                                <th className="py-3 border-0">Condition</th>
                                <th className="py-3 border-0">Last Visit</th>
                                <th className="pe-4 py-3 text-end border-0 rounded-end">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {patients.map((patient) => (
                                <tr key={patient.id}>
                                    <td className="ps-4">
                                        <div className="d-flex align-items-center">
                                            <div className="bg-primary bg-opacity-10 text-primary rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: 40, height: 40 }}>
                                                {patient.name.charAt(0)}
                                            </div>
                                            <div>
                                                <div className="fw-bold text-theme-primary">{patient.name}</div>
                                                <div className="small text-muted">ID: #P-{patient.id}00</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="text-theme-secondary">{patient.age} / {patient.gender}</td>
                                    <td><span className="badge bg-info bg-opacity-10 text-info">{patient.condition}</span></td>
                                    <td className="text-theme-secondary">{new Date(patient.lastVisit).toLocaleDateString()}</td>
                                    <td className="text-end pe-4">
                                        <Button variant="link" className="text-secondary p-0">
                                            <MoreVertical size={18} />
                                        </Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default MyPatients;
