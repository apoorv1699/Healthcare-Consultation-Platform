import api from "./api";

const addReview = (reviewData) => {
    return api.post("/reviews", reviewData);
};

const getDoctorReviews = (doctorId) => {
    return api.get(`/reviews/doctor/${doctorId}`);
};

const ReviewService = {
    addReview,
    getDoctorReviews
};

export default ReviewService;
