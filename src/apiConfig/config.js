//DEBUG:
// - get baseURL from process.env based on environment
// - channel route is registered as auth, how do you call the apis from express?
const apiConfig = {
    auth: {
        getUserAuth: () => `${serviceConfig.getBaseUrl()}/auth/session-data`
    }
}

export default apiConfig