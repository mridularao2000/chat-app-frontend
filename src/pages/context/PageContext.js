//UGLY: DON'T NEED THIS AT ALL


// import React, { useEffect } from 'react';
// import Login from '../login';
// import SignUpPage from '../signup';
// import ChatPage from '../chatpage';
// import { createContext } from '@/utils/context';
// import { pages } from '@/utils/constants';
// import { useAppContext } from './AppContext';


// const usePageHook = () => {
//     //DEBUG: refine this properly - only getting userData when user is registered. Populate user knowing that you didn't get anything back from authentication
//     const { openChatsPage } = useAppContext();
//     const handleSubmit = (formValues) => {  //QUES: should be in userService? Along with other user apis?
//         // handle sign-up logic
//         //todo: generate a userId? that'll be there in mongoDB yea?
//         const userData = socket.emit('register', formValues);
//         console.log('userData====>', userData);
//         openChatsPage(userData);
//       };
//       //todo: write a function to get all messages of a particular channelId
//     return {
//         socket,
//         handleSubmit,
//         user
//     }
// }

// const [ PageProvider, usePageContext ] = createContext(usePageHook);

// export { PageProvider, usePageContext }