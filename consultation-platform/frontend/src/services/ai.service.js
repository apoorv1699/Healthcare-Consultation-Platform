import api from "./api";

const getDailyHealthTip = () => {
    return api.get("/ai/health-tip");
};

const AIService = {
    getDailyHealthTip
};

export default AIService;

