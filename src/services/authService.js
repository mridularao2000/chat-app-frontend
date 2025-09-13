import { io } from "socket.io-client";
import React, { useEffect } from 'react';

const socket = io('http://localhost:3000/',{
    withCredentials: true
});

socket.on('register', data => {
    console.log(data);
})

const sendMessage = (message) => {
    socket.emit('sendMessage', message);
};

function MyComponent() {
    useEffect(() => {
        // Connect the socket when the component mounts
        socket.connect();

        // Disconnect the socket when the component unmounts
        return () => {
            socket.disconnect();
        };
    }, []); // Empty dependency array ensures this runs only once on mount/unmount

    // ... rest of your component logic and event handling
}
