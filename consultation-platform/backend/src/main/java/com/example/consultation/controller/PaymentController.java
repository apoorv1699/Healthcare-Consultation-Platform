package com.example.consultation.controller;

import com.razorpay.Order;
import com.razorpay.RazorpayClient;
import com.razorpay.RazorpayException;
import com.razorpay.Utils;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/payment")
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
public class PaymentController {

    @Autowired
    private RazorpayClient razorpayClient;

    @Autowired
    private com.example.consultation.service.NotificationService notificationService;

    @Value("${razorpay.key.secret:secret_placeholder}")
    private String keySecret;

    @PostMapping("/create-order")
    public ResponseEntity<?> createOrder(@RequestBody Map<String, Object> data) {
        try {
            int amount = Integer.parseInt(data.get("amount").toString());

            JSONObject orderRequest = new JSONObject();
            orderRequest.put("amount", amount * 100);
            orderRequest.put("currency", "INR");
            orderRequest.put("receipt", "txn_" + System.currentTimeMillis());

            Order order = razorpayClient.orders.create(orderRequest);
            return ResponseEntity.ok(order.toString());

        } catch (RazorpayException e) {
            return ResponseEntity.badRequest().body("Error creating order: " + e.getMessage());
        }
    }

    @PostMapping("/verify")
    public ResponseEntity<?> verifyPayment(@RequestBody Map<String, Object> data) {
        try {
            String orderId = (String) data.get("razorpay_order_id");
            String paymentId = (String) data.get("razorpay_payment_id");
            String signature = (String) data.get("razorpay_signature");

            Long userId = null;
            if (data.containsKey("userId")) {
                Object userIdObj = data.get("userId");
                if (userIdObj instanceof Integer) {
                    userId = ((Integer) userIdObj).longValue();
                } else if (userIdObj instanceof String) {
                    userId = Long.parseLong((String) userIdObj);
                } else if (userIdObj instanceof Long) {
                    userId = (Long) userIdObj;
                }
            }

            JSONObject options = new JSONObject();
            options.put("razorpay_order_id", orderId);
            options.put("razorpay_payment_id", paymentId);
            options.put("razorpay_signature", signature);

            boolean isValid = Utils.verifyPaymentSignature(options, keySecret);

            if (isValid) {
                if (userId != null) {
                    notificationService.createNotification(
                            userId,
                            "Payment Successful! Transaction ID: " + paymentId,
                            com.example.consultation.model.Notification.NotificationType.PAYMENT,
                            com.example.consultation.model.Notification.NotificationChannel.IN_APP);
                    notificationService.createNotification(
                            userId,
                            "Payment Receipt: " + paymentId + ". Thank you for your payment.",
                            com.example.consultation.model.Notification.NotificationType.PAYMENT,
                            com.example.consultation.model.Notification.NotificationChannel.EMAIL);
                }
                return ResponseEntity.ok("Payment Verified");
            } else {
                return ResponseEntity.badRequest().body("Invalid Signature");
            }

        } catch (RazorpayException e) {
            return ResponseEntity.badRequest().body("Error verifying payment: " + e.getMessage());
        }
    }
}
