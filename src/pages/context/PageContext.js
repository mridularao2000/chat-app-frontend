import { createContext } from '@/utils/context';
import React from 'react';

const usePageHook = () => {
    //TODO: need to get userdata here, based on user authentication we'll render the page components
    //TODO: use mapper to 
}

const [ PageProvider, usePageContext ] = createContext(usePageHook);

export { PageProvider, usePageContext }