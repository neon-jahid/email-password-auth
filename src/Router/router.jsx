import { createBrowserRouter } from 'react-router';
import Root from '../Root/Root';
import ErrorPage from '../Components/Error/ErrorPage';
import Home from '../Pages/Home';
import About from '../Pages/About';
import Contact from '../Pages/Contact';
import Products from '../Pages/Products';
import Login from '../Pages/Auth/Login';
import Register from '../Pages/Auth/Register';
import Items from '../Pages/Items';

export const router = createBrowserRouter([
    {
        path: '/',
        errorElement: ErrorPage,
        Component: Root,
        children: [
            {
                index: true,
                Component: Home,
            },
            {
                path: 'about',
                Component: About,
            },
            {
                path: 'contact',
                Component: Contact,
            },
            {
                path: 'products',
                Component: Products,
            },

            {
                path: 'login',
                Component: Login,
            },
            {
                path: 'register',
                Component: Register,
            },
            {
                path: 'items',
                Component: Items,
            },
        ],
    },
]);
