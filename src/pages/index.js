//TODO: put todos
//FIXME: breaking bugs
//DEBUG: more refinement and notes on improper code
//NOTE: for tracing code
//RESOURCE_ATTACHED: what are we referencing
//UGLY: clean up and write proper code
import 'dotenv/config'
import { io } from "socket.io-client";
import { AppProvider } from "./context/AppContext";
// import { PageProvider } from "./context/PageContext";
import PageSelector from "./context/PageSelector";
import { ModalContextProvider } from "./context/ModalContext";

// dotenv.config({ path: '.env' })

export default function Home() {
  const socket = io("http://localhost:3001", {
    withCredentials: true
  });
  return (
    <>
      {/* <PageProvider socket={socket}> */}
      <AppProvider socket={socket}>
        <ModalContextProvider>
          <PageSelector />
        </ModalContextProvider>
      </AppProvider>
      {/* </PageProvider> */}
    </>
  );
}

