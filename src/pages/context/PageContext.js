import React, { useEffect } from 'react';
import LogIn from '../login';
import SignUpPage from '../signup';
import ChatPage from '../chatpage';
import { createContext } from '@/utils/context';
import { pages } from '@/utils/constants';
import { useAppContext } from './AppContext';

//FIXME: this should contain events pertaining to user interactions after getting confirmation that the user is authenticated

const usePageHook = () => {
    //DEBUG: refine this properly - only getting userData when user is registered. Populate user knowing that you didn't get anything back from authentication
    const { openChatsPage } = useAppContext();
    const handleSubmit = (formValues) => { 
        // handle sign-up logic
        //todo: generate a userId? that'll be there in mongoDB yea?
        const userData = socket.emit('register', formValues);
        console.log('userData====>', userData);
        openChatsPage(userData);
      };
    return {
        socket,
        handleSubmit,
        user
    }
}

const [ PageProvider, usePageContext ] = createContext(usePageHook);

export { PageProvider, usePageContext }