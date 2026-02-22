
# ConsultPro - Healthcare Consultation Platform

ConsultPro is a modern, full-stack healthcare platform designed to connect patients with specialized doctors. It features real-time consultations, AI-powered health advice, automated appointment scheduling, and secure payment processing.

## 🚀 Key Features

- **Patient Dashboard**: Overview of health stats, upcoming appointments, and medical records.
- **Doctor Hub**: Manage schedule, accept/reject appointment requests, and track earnings.
- **AI Health Tips**: Dynamic, AI-generated daily wellness advice with interactive "Read More" insights.
- **Real-time Chat**: Secure messaging between patients and providers using WebSockets.
- **Video Consultations**: Integrated high-quality video meetings via Jitsi Meet.
- **Secure Payments**: Integrated Razorpay gateway for seamless consultation fee processing.
- **Role-Based Access**: Secure portals for Patients, Doctors, and Administrators.

## 🛠️ Technology Stack

### Backend
- **Java 21**: Core language runtime.
- **Spring Boot 4.x**: Main backend framework.
- **Spring Security & JWT**: Authentication and session management.
- **Spring Data JPA & Hibernate**: Database abstraction and ORM.
- **MySQL**: Persistent relational storage.
- **Spring WebSockets**: Real-time messaging infrastructure.
- **Razorpay SDK**: Payment gateway integration.
- **Lombok**: Boilerplate reduction.

### Frontend
- **React 19**: Modern UI component architecture.
- **Vite**: Ultra-fast build tool and dev server.
- **Bootstrap 5 & React-Bootstrap**: Responsive design and UI components.
- **Lucide React**: Clean and consistent iconography.
- **FullCalendar**: Comprehensive scheduling and calendar views.
- **Axios**: API communication layer.
- **Jitsi Meet**: Integrated WebRTC video consultation.
- **StompJS / SockJS**: WebSocket client for real-time features.

## 📦 Installation & Setup

### Prerequisites
- JDK 21+
- Node.js 18+
- MySQL Server 8.0+
- Maven 3.8+

### Backend Setup
1. Navigate to the `/backend` directory.
2. Configure your MySQL credentials in `src/main/resources/application.properties`.
3. Run the application:
   ```bash
   ./mvnw spring-boot:run
   ```

### Frontend Setup
1. Navigate to the `/frontend` directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## 📄 License
Common Development and Distribution License (CDDL)
