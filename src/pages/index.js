//TODO: put todos
//FIXME: breaking bugs
//DEBUG: more refinement and notes on improper code
//NOTE: for tracing code
//RESOURCE_ATTACHED: what are we referencing
//UGLY: clean up and write proper code

import { io } from "socket.io-client";
import { AppProvider } from "./context/AppContext";
import { PageProvider } from "./context/PageContext";
import PageSelector from "./context/PageSelector";

export default function Home() {
  const socket = io("http://localhost:3000", {
    withCredentials: true
  });
  return (
    <>
      <PageProvider socket={socket}>
        <AppProvider socket={socket}>
          <PageSelector /> 
        </AppProvider>
      </PageProvider>
    </>
  );
}

