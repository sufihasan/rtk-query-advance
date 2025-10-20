import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout";
import Home from "../pages/Home";
import Users from "../pages/Users";
import AddUsers from "../pages/AddUsers";
import EditeUsers from "../pages/EditeUsers";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <RootLayout />,
        children: [
            {
                index: true,
                element: <Home />
            },
            {
                path: '/users',
                element: <Users />
            },
            {
                path: '/addUsers',
                element: <AddUsers />
            },
            {
                path: '/editUsers',
                element: <EditeUsers />
            }
        ]
    },
]);

