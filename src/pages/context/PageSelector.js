import RenderModal from "@/components/Modal/RenderModal";
import { useModalContext } from "./ModalContext";
import { pages } from "@/utils/constants";
import { useAppContext } from "./AppContext";
import { Fragment } from "react";
import Login from "../login";
import ChatPage from "../chatpage";
import SignUpPage from "../signup";

const pagesMapper = {
    [pages.LOGIN]: () => <Login />,
    [pages.CHATS]: () => <ChatPage />,
    [pages.SIGNUP]: () => <SignUpPage />,
}

const PageSelector = () => {
    const { currentPage } = useAppContext();
    const { modalConfig } = useModalContext();

    const renderModal = () => {
        return modalConfig.display && <RenderModal />
    }

    console.log("PageSelector Rendered: currentPage ->", currentPage);
    //TODO: here, the currentPage is only a string ('loginPage'). We need all these attributes - pageName, pageProps

    return (
        <Fragment>
            {/* {renderModal()} */}
            {pagesMapper[currentPage.pageName] && pagesMapper[currentPage.pageName](currentPage.pageProps)}
        </Fragment>
    )
}

export default PageSelector;