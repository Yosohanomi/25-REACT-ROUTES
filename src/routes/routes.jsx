import { frontRoutes } from "../frontRoutes/frontRoutes";
import MainLayout from "../layouts/MainLayout";
import About from "../pages/About";
import Contacts from "../pages/Contacts";
import Home from "../pages/Home";
import Page404 from "../pages/Page404";


export const routes = [
    {
        element: <MainLayout/>,
        path:frontRoutes.mainLayout,
        children: [
            {
                element: <Home/>,
                index: true,
                meta: {
                    name:"Home",
                    inMenu:true
                }
            },
            {
                element: <About/>,
                path: frontRoutes.about,
                meta: {
                    name:"About",
                    inMenu:true
                }
            },
            {
                element: <Contacts/>,
                path: frontRoutes.contacts,
                meta: {
                    name:"Contacts",
                    inMenu:true
                }
            },
            {
                element: <Page404/>,
                path: frontRoutes.page404,
                meta: {
                    inMenu:false
                }
            },
        ]
    }
]