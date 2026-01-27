import { useModalContext } from '@/pages/context/ModalContext'
import React from 'react'

const RenderModal = () => {
    const { modalConfig } = useModalContext();

    const { Component: Modal, props } = modalConfig
    return (
        <Modal {...props} />
    )
}

export default RenderModal