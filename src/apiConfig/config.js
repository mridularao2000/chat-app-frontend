//DEBUG:
// - get baseURL from process.env based on environment
// - channel route is registered as auth, how do you call the apis from express?
const baseURL = 'http://localhost:3001';
// const baseURL = process.env.LOCAL_BASE_URL
const apiConfig = {
    auth: {
        getUserAuth: () => {
            console.log(baseURL)
            return `${baseURL}/auth/session-data`
        }
    },
    message: {
        getAllMessages: (channelId) => `${baseURL}/message/${channelId}/messages`,
        updateMessage: (channelId, messageId) => `${baseURL}/message/${channelId}/modify/${messageId}`,
        deleteMessage: (channelId, messageId) => `${baseURL}/message/${channelId}/delete/${messageId}`,
    },
    channel: {
        findChannelByName: (channelName) => `${baseURL}/channel/${channelName}`,
    },
    user: {
        getUsers: (userInput) => `${baseURL}/users/search?${userInput}`
    }
}

export default apiConfig

//todo: which ones are events are which ones are api calls - 'send-message' is the only event 