import ChatPage from "./chatpage";
import LogIn from "./login";
import SignUp from "./signup";
import { AppProvider } from "./context/AppContext";
import { io } from "socket.io-client";

export default function Home() {
  const socket = io("http://localhost:3000");
  //export socket through Context
  return (
    <>
      <AppProvider socket={socket}>
        <SignUp />
        {/* <LogIn /> */}
        {/* <ChatPage /> */}
      </AppProvider>
    </>
  );
}
