import { createContext } from '@/utils/context';
import React, { useEffect, useState } from 'react';

const useAppHook = ({ socket }) => {
    const [ user, setUser ] = useState({});
    const handleSubmit = (event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const formValues = {
          firstName: data.get('firstName'),
          lastName: data.get('lastName'),
          email: data.get('email'),
          password: data.get('password'),
        };
        // handle sign-up logic
        //todo: generate a userId? that'll be there in mongoDB yea?
        const userData = socket.emit('register', formValues);
        console.log('userData====>', userData);
        setUser(userData);
      };
    return {
        socket,
        handleSubmit,
        user
    }
}

const [AppProvider, useAppContext] = createContext(useAppHook);
export { AppProvider, useAppContext }