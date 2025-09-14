const { useAppContext } = require("./AppContext");

const pagesMapper = {
    [pages.LOGIN]: () => <LogIn />,
    [pages.CHATS]: () => <ChatPage />,
    [pages.SIGNUP]: () => <SignUpPage />,
}

const PageSelector = () => {
    const { currentPage } = useAppContext();
    return (
        <Fragment>
            {pagesMapper[currentPage.pageName] && pagesMapper[currentPage.pageName](currentPage.pageProps)}
        </Fragment>
    )
}

export default PageSelector;