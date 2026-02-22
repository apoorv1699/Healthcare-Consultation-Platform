import React from "react";
import { Row, Col, Card } from "react-bootstrap";
import { DollarSign, TrendingUp, CreditCard, Calendar } from "lucide-react";
import DashboardLayout from "./DashboardLayout";

const StatCard = ({ title, value, icon, color }) => (
    <Card className="border-0 shadow-sm h-100 bg-theme-surface">
        <Card.Body className="d-flex align-items-center p-3 p-xl-4">
            <div className={`p-3 rounded-circle bg-${color} bg-opacity-10 text-${color} me-3 d-flex align-items-center justify-content-center`} style={{ width: '48px', height: '48px', minWidth: '48px' }}>
                {React.cloneElement(icon, { size: 24 })}
            </div>
            <div className="overflow-hidden">
                <p className="text-muted mb-1 small text-uppercase fw-bold text-truncate">{title}</p>
                <h3 className="mb-0 fw-bold text-theme-primary text-truncate">{value}</h3>
            </div>
        </Card.Body>
    </Card>
);

const SimpleBarChart = () => {
    // Mock data for the chart
    const data = [35, 60, 45, 80, 50, 75, 65, 90, 70, 55, 85, 95];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    return (
        <div className="d-flex align-items-end justify-content-between h-100 w-100" style={{ minHeight: '200px', gap: '8px' }}>
            {data.map((h, i) => (
                <div key={i} className="flex-grow-1 d-flex flex-column align-items-center" style={{ maxWidth: '40px' }}>
                    <div
                        className="w-100 bg-primary bg-opacity-75 rounded-top"
                        style={{
                            height: `${h}%`,
                            opacity: 0.6 + (h / 300),
                            transition: 'height 0.5s ease'
                        }}
                    />
                    <small className="text-muted mt-2 d-none d-sm-block" style={{ fontSize: '10px' }}>{months[i]}</small>
                    <small className="text-muted mt-2 d-block d-sm-none" style={{ fontSize: '10px' }}>{months[i].charAt(0)}</small>
                </div>
            ))}
        </div>
    );
};

const Earnings = () => {
    return (
        <DashboardLayout role="doctor">
            <div className="p-4">
                <h3 className="fw-bold mb-4 text-theme-primary">Earnings & Analytics</h3>

                <Row className="g-3 g-xl-4 mb-4">
                    <Col xs={12} sm={6} lg={3}>
                        <StatCard
                            title="Total Revenue"
                            value="$12,450"
                            icon={<DollarSign />}
                            color="success"
                        />
                    </Col>
                    <Col xs={12} sm={6} lg={3}>
                        <StatCard
                            title="This Month"
                            value="$2,450"
                            icon={<TrendingUp />}
                            color="primary"
                        />
                    </Col>
                    <Col xs={12} sm={6} lg={3}>
                        <StatCard
                            title="Paid Sessions"
                            value="84"
                            icon={<CreditCard />}
                            color="info"
                        />
                    </Col>
                    <Col xs={12} sm={6} lg={3}>
                        <StatCard
                            title="Pending"
                            value="$450"
                            icon={<Calendar />}
                            color="warning"
                        />
                    </Col>
                </Row>

                <Card className="border-0 shadow-sm bg-theme-surface p-4 rounded-4">
                    <div className="d-flex justify-content-between align-items-center mb-4">
                        <h5 className="fw-bold text-theme-primary mb-0">Revenue Growth</h5>
                        <select className="form-select w-auto bg-theme-background text-theme-primary border-theme shadow-none" defaultValue="2023">
                            <option>2023</option>
                            <option>2022</option>
                        </select>
                    </div>
                    <div style={{ height: '300px' }} className="w-100">
                        <SimpleBarChart />
                    </div>
                </Card>
            </div>
        </DashboardLayout>
    );
};

export default Earnings;
