import apiConfig from "@/apiConfig/config";

const { httpService } = require("@/httpService/httpService");

const getAllMessages = async (channelId) => {
    const URL = apiConfig.message.getAllMessages(channelId);
    const { success, data, error = {} } = await httpService.get(URL);
    return success ? { data } : { error };
};

const createNewMessage = async (socket, messageData) => {
    await socket.emit('send-message', messageData);
    await socket.on('receive-message', newMessage => console.log(newMessage)) //LATER: need to see how we can keep a count of unread messages using this
    return success ? { messageData } : { error }; //QUES: how are we receiving errors from socket
};

const editMessage = async (channelId, messageId) => {
    const URL = apiConfig.message.updateMessage(channelId, messageId);
    // const body = { ...reqBody, ...serviceConfig.getZoneInfo() };
    const { success, data, error = {} } = await httpService.put(URL);
    return success ? { data } : { error };
};

const deleteMessage = async (channelId, messageId) => {
    const URL = apiConfig.message.deleteMessage(channelId, messageId);
    // const body = { ...reqBody, ...serviceConfig.getZoneInfo() };
    const { success, data, error = {} } = await httpService.delete(URL);
    return success ? { data } : { error };
};

export {
    getAllMessages,
    createNewMessage,
    editMessage,
    deleteMessage
}