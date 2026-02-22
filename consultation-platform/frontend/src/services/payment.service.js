import axios from 'axios';

const API_URL = "http://localhost:8081/api/payment";

const createOrder = async (amount) => {
    return await axios.post(`${API_URL}/create-order`, { amount }, {
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
    });
};

const verifyPayment = async (data) => {
    return await axios.post(`${API_URL}/verify`, data, {
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
    });
};

const PaymentService = {
    createOrder,
    verifyPayment
};

export default PaymentService;
