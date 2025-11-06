import { Route } from "react-router-dom";
import AdminTemplate from "../Admin";
import AddUserPage from "../Admin/AddUserPage";
import AuthPage from "../Admin/AuthPage";
import Dashboard from "../Admin/Dashboard";
import HomeTemplate from "../Home";
import AboutPage from "../Home/AboutPage";
import DetailPage from "../Home/DetailPage";
import HomePage from "../Home/HomePage";
import ListMoviePage from "../Home/ListMoviePage";


export const routes = [
    {
        path: "",
        element: HomeTemplate,
        nested: [
            {
                path: "",
                element: HomePage
            },
            {
                path: "about",
                element: AboutPage
            },
            {
                path: "list-movie",
                element: ListMoviePage
            },
            {
                path: "detail/:id",
                element: DetailPage
            },
        ]
    },
    {
        path: "admin",
        element: AdminTemplate,
        nested: [
            { path: "dashboard", element: Dashboard },
            { path: "add-user", element: AddUserPage },
        ]
    },
    {
        path: "auth",
        element: AuthPage,
    },

]
export const renderRoute = () => {
    return routes.map((item) => {
        if (item.nested) {
            return (<Route path={item.path} element={<item.element />}>
                {item.nested.map((route) => {
                    return <Route path={route.path} element={<route.element />} />
                })}
            </Route>
            );
        } else {
            return <Route path={item.path} element={<item.element />} />
        }
    })
}