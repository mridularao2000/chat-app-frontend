import React, { useEffect, useState } from 'react';
import { checkUserAuth } from '@/services/authService';
import { pages } from '@/utils/constants';
import { createContext } from '@/utils/context';

const useAppHook = ({ socket }) => {
  const [user, setUser] = useState({});
  const [currentPage, setCurrentPage] = useState({
    pageName: '', //DEBUG: do we need defaultPageName? -> really depends on authentication
    pageProps: {}
  });

  console.log("currentPage====>", currentPage);

  //QUES: will the setUser thing reset the value of currentPage? -> useState sets independently, setting multiple states together bunches states together, thus the whole page refreshes when all the states are set once.
  const openChatsPage = (userData) => {
    setUser(userData);
    setCurrentPage({ pageName: pages.CHATS, pageProps: {} });
  }

  const openLoginPage = () => {
    setCurrentPage({ pageName: pages.LOGIN, pageProps: {} });
  }

  useEffect(() => {
    const fetchUser = async () => {
      const { data, error } = await checkUserAuth();
      if (data) {
        //TODO: check if this also covers the 14 day period
        setUser(data.user);
        openChatsPage(data.user); //this time and when the user logs in and is authenticated we direct to chat page
      } else if (error) {
        setCurrentPage({ pageName: pages.LOGIN, pageProps: {} }); //note: redirecting to Login page since no user authenticated
        //TODO: THIS SHOULD SET pageName AS pages.LOGIN and pageProps as {}
      }
    }
    fetchUser();
  }, []);
  return {
    socket,
    user,
    setUser,
    currentPage,
    openChatsPage,
    openLoginPage
  }
}

const [AppProvider, useAppContext] = createContext(useAppHook);
export { AppProvider, useAppContext }