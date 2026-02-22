import React, { useState, useContext } from 'react';
import { Container, Card, Button, Spinner, Alert } from 'react-bootstrap';
import { CreditCard, CheckCircle, XCircle } from 'lucide-react';
import PaymentService from '../services/payment.service';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const PaymentPage = () => {
    const { currentUser } = useContext(AuthContext);
    const [amount, setAmount] = useState(500); // Default amount
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState(null); // 'success', 'failed'
    const navigate = useNavigate();

    const loadRazorpayScript = () => {
        return new Promise((resolve) => {
            const script = document.createElement('script');
            script.src = 'https://checkout.razorpay.com/v1/checkout.js';
            script.onload = () => resolve(true);
            script.onerror = () => resolve(false);
            document.body.appendChild(script);
        });
    };

    const handlePayment = async () => {
        setLoading(true);
        setStatus(null);

        const isScriptLoaded = await loadRazorpayScript();
        if (!isScriptLoaded) {
            alert('Razorpay SDK failed to load. Are you online?');
            setLoading(false);
            return;
        }

        try {
            // 1. Create Order
            const orderRes = await PaymentService.createOrder(amount);
            // Parse the JSON string response from backend
            const orderData = JSON.parse(orderRes.data.body);

            const options = {
                key: "rzp_test_placeholder", // Replace with actual key in production
                amount: orderData.amount,
                currency: orderData.currency,
                name: "ConsultPro",
                description: "Consultation Fee",
                image: "https://via.placeholder.com/150",
                order_id: orderData.id,
                handler: async function (response) {
                    try {
                        // 2. Verify Payment
                        const verifyPayload = {
                            ...response,
                            userId: currentUser?.id
                        };
                        const verifyRes = await PaymentService.verifyPayment(verifyPayload);
                        if (verifyRes.status === 200) {
                            setStatus('success');
                        }
                    } catch (error) {
                        setStatus('failed');
                        console.error(error);
                    }
                },
                prefill: {
                    name: currentUser?.username || "Guest",
                    email: currentUser?.email || "guest@example.com",
                    contact: "9999999999"
                },
                theme: {
                    color: "#3399cc"
                }
            };

            const rzp1 = new window.Razorpay(options);
            rzp1.on('payment.failed', function (response) {
                setStatus('failed');
                alert(response.error.description);
            });
            rzp1.open();
            setLoading(false); // Stop loading, modal is open

        } catch (error) {
            console.error("Payment Error: ", error);
            setStatus('failed');
            setLoading(false);
        }
    };

    return (
        <Container className="d-flex justify-content-center align-items-center vh-100 bg-light">
            <Card className="shadow-lg border-0 p-4" style={{ maxWidth: '400px', width: '100%' }}>
                <Card.Body className="text-center">
                    <div className="mb-4">
                        <div className="bg-primary bg-opacity-10 text-primary rounded-circle d-inline-flex p-4 mb-3">
                            <CreditCard size={48} />
                        </div>
                        <h4 className="fw-bold">Make Payment</h4>
                        <p className="text-muted">Secure transaction via Razorpay</p>
                    </div>

                    <div className="mb-4">
                        <h2 className="fw-bold text-dark">${amount}</h2>
                    </div>

                    {status === 'success' && (
                        <Alert variant="success" className="d-flex align-items-center justify-content-center">
                            <CheckCircle size={20} className="me-2" /> Payment Successful!
                        </Alert>
                    )}

                    {status === 'failed' && (
                        <Alert variant="danger" className="d-flex align-items-center justify-content-center">
                            <XCircle size={20} className="me-2" /> Payment Failed!
                        </Alert>
                    )}

                    {!status && (
                        <Button
                            variant="primary"
                            size="lg"
                            className="w-100 rounded-pill fw-bold"
                            onClick={handlePayment}
                            disabled={loading}
                        >
                            {loading ? <Spinner animation="border" size="sm" /> : 'Pay Now'}
                        </Button>
                    )}

                    <Button variant="link" className="text-muted mt-3" onClick={() => navigate(-1)}>
                        Cancel
                    </Button>
                </Card.Body>
            </Card>
        </Container>
    );
};

export default PaymentPage;
