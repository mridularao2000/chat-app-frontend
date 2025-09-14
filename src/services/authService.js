import apiConfig from '@/apiConfig/config';
import { httpService } from '@/httpService/httpService';
import React, { useEffect } from 'react';

//TODO: register an api here to call /session-data to authenticate user 
    //todo: create httpService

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
const checkUserAuth = async () => {
    const URL = apiConfig.auth.getUserAuth();
    // const body = { ...reqBody, ...serviceConfig.getZoneInfo() };
    const { success, data, error = {} } = await httpService.get(URL);
    return success ? { data } : { error };
  };

export {
    checkUserAuth
}