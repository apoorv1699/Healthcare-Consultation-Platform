import api from "./api";

const getMyProfile = () => {
    return api.get("/profile/me");
};

const updateProfile = (data) => {
    return api.put("/profile", data);
};

const getDashboardData = () => {
    return api.get("/dashboard");
};

const addReview = (data) => {
    return api.post("/reviews", data);
};

const getDoctorReviews = (doctorId) => {
    return api.get(`/reviews/doctor/${doctorId}`);
};

const getProviders = () => {
    return api.get("/user/providers");
};

const UserService = {
    getMyProfile,
    updateProfile,
    getDashboardData,
    addReview,
    getDoctorReviews,
    getProviders
};

export default UserService;
