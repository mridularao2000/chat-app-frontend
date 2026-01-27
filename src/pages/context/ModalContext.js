import { useState } from 'react';
import { createContext } from '@/utils/context';

const initialModalConfig = {
  display: false,
  component: null,
  props: {},
};
const useModalHook = () => {
  const [modalConfig, setModalConfig] = useState(initialModalConfig);
  const closeModal = () => {
    setModalConfig(initialModalConfig);
  };
  return {
    modalConfig,
    setModalConfig,
    closeModal,
  };
};
const [ModalContextProvider, useModalContext] = createContext(useModalHook);
export { ModalContextProvider, useModalContext };
