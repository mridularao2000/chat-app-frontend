import apiConfig from "@/apiConfig/config";

const { httpService } = require("@/httpService/httpService");

// const getAllChannel = async (userId) => {
//     const URL = apiConfig.message.getAllMessages(channelId);
//     const { success, data, error = {} } = await httpService.get(URL);
//     return success ? { data } : { error };
// };

const getOneChannel = async (channelName) => {
    const URL = apiConfig.channel.findChannelByName(channelName);
    const { success, data, error = {} } = await httpService.get(URL);
    return success ? { data } : { error };
};

const createNewChannel = async (socket, channelData) => {
    await socket.emit('join-room', channelData);
    await socket.on('channel-created', newChannel => console.log(newChannel)) //LATER: need to see how we can keep a count of unread messages using this
    return success ? { newChannel } : { error }; //QUES: how are we receiving errors from socket
};

// const editMessage = async (channelId, messageId) => {
//     const URL = apiConfig.message.updateMessage(channelId, messageId);
//     // const body = { ...reqBody, ...serviceConfig.getZoneInfo() };
//     const { success, data, error = {} } = await httpService.put(URL);
//     return success ? { data } : { error };
// };

const leaveRoom = async (channelData) => {
    await socket.emit('leave-room', channelData, (response) => {
        if(response.error) {
            const error = response.error
            return { success: false, error }
        } else {
            const data = response.data
            return { success: true, data }
        }
    })
};

export {
    getOneChannel,
    createNewChannel,
    leaveRoom
}