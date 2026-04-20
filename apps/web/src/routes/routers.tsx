import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/home/Home";
import Dashboard from "../pages/dashboard/dashboard";
import App from "../App";

export const router= createBrowserRouter([
    {
        path:'/',
        element:<App/>,
        children: [
            {
                index: true,
                element: <Home/>
            },
                {
            path:'dashboard',
            element:<Dashboard/>
        }
        ]
    },

])