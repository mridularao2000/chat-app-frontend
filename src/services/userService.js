import apiConfig from "@/apiConfig/config";

const { httpService } = require("@/httpService/httpService");

const getUsers = async (userInput) => {
    const URL = apiConfig.user.getUsers(userInput);
    const { success, data, error = {} } = await httpService.get(URL);
    return success ? { data } : { error };
};

export {
    getUsers
}