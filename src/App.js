
import ReactDOM from 'react-dom/client'
import Footer from "./components/Footer"
import Header from "./components/Header"
import Restaurant from "./components/Restaurant"
import { createBrowserRouter, RouterProvider, Outlet } from 'react-router'
import Error from './pages/Error'
import About from './pages/About'
import Contact from './pages/Contact'
import RestaurantMenu from './pages/RestaurantMenu'
import LoginPage from './pages/LoginPage'

const  AppLayout =() =>{
    return(
        <>
        <div>
            <Header/>
            <Outlet/>
            <Footer/>
        </div>
        </>
    )
}

const appRouter = createBrowserRouter([
    {
        path : '/',
        element : <AppLayout/>,
        children:[
            {
                path:"/",
                element:<Restaurant/> 
            },
            {
                path : "/home",
                element:<Restaurant/>
            },
           {
               path : "/about",
               element :<About/>
           },
           {
               path : "/contact",
               element:<Contact/>
           },
           {
            path:"/restaurant/:id",
            element:<RestaurantMenu/>
           },
        ],

        errorElement:<Error/>
    },
    {
            path:"/loginpage",
            element:<LoginPage/>
    }
])

const root = ReactDOM.createRoot(document.getElementById('root'))
root.render(<RouterProvider router = {appRouter}/>)