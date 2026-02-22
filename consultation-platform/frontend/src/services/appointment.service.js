import api from "./api";

const addAvailability = (startTime, endTime) => {
    return api.post("/appointments/availability", {
        startTime,
        endTime,
    });
};

const getProviderAvailability = (providerId) => {
    return api.get(`/appointments/availability/${providerId}`);
};

const bookAppointment = (providerId, availabilityId, startTime, reason) => {
    return api.post("/appointments/book", {
        providerId,
        availabilityId,
        startTime,
        reason,
    });
};

const getMyAppointments = () => {
    return api.get("/appointments/my-appointments");
};

const updateAppointmentStatus = (appointmentId, status) => {
    return api.put(`/appointments/${appointmentId}/status`, { status });
};

const AppointmentService = {
    addAvailability,
    getProviderAvailability,
    bookAppointment,
    getMyAppointments,
    updateAppointmentStatus,
};

export default AppointmentService;
