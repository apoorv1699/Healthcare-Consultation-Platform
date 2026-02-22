import api from "./api";

const getChatHistory = (senderId, recipientId) => {
    return api.get("/messages/" + senderId + "/" + recipientId);
};

const getConversations = (userId) => {
    return api.get("/conversations/" + userId);
};

const ChatService = {
    getChatHistory,
    getConversations,
};

export default ChatService;
