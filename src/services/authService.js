
import apiConfig from '@/apiConfig/config';
import { httpService } from '@/httpService/httpService';

//QUES: when to do this???
// function MyComponent() {
//     useEffect(() => {
//         // Connect the socket when the component mounts
//         socket.connect();

//         // Disconnect the socket when the component unmounts
//         return () => {
//             socket.disconnect();
//         };
//     }, []); // Empty dependency array ensures this runs only once on mount/unmount

//     // ... rest of your component logic and event handling
// }
const registerUser = (formValues, socket) => {
    socket.emit('register', formValues, (response) => {
        if(response.error) {
            const error = response.error
            return { success: false, error }
        } else {
            const data = response.data
            return { success: true, data }
        }
    });
}

const checkUserAuth = async () => {
    const URL = apiConfig.auth.getUserAuth();
    const { success, data, error = {} } = await httpService.get(URL);
    console.log("success:", success, "data:", data, "error:", error);
    return success ? { data } : { error };
};
//todo: create api to log out 
export {
    checkUserAuth,
    registerUser
}