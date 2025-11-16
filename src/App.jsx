import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { Toaster } from "react-hot-toast"
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import AboutUs from "./componenets/AboutUs/aboutus"
import Cart from "./componenets/Cart/cart"
import Contactus from "./componenets/contactUs/contactus"
import Home from "./componenets/Home/home"
import Layout from "./componenets/Layou/Layout"
import NotFound from "./componenets/NotFound/NotFound"
import Shop from "./componenets/Shop/shop"

const client = new QueryClient

const router = createBrowserRouter([
  {path: '' , element : <Layout/> , children:[
    {path: '' , element: <Home/> },
    {path: '/home' , element: <Home/> },
    {path: '/aboutus' , element: <AboutUs/> },
    {path: '/contactus' , element: <Contactus/> },
    {path: '/shop' , element: <Shop/> },
    {path: '/cart' , element: <Cart/> },



    {path: '*' , element: <NotFound/>},
    ]
  }
]);


export default function App(){
  return (
    <>
    <QueryClientProvider client={client}>

    
    <RouterProvider router={router}/>
    <Toaster/>
 
    
    </QueryClientProvider>
    
    </>
  )
}