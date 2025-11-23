import React from "react"
import Navbar from "./components/Navbar"
import Home from "./components/Home"
import Fruits from "./components/Fruits/Fruits"
import Dairy from "./components/Dairy/Dairy"
import SeaFood from "./components/SeaFood/SeaFood"
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import AllProducts from "./components/AllProducts/AllProducts"
import Vegetables from "./components/Vegetable/Vegetable"
import Layout from './components/Layout/Layout'

function App() {
  
const allRoutes = createBrowserRouter([
  {
    path : '/',
    element: <Layout/>,
    children: [
      {
    path : '/',
    element :  <Home/>
  },
  {
    path : '/fruits',
    element : <Fruits/>
  },
  {
    path : '/dairy',
    element : <Dairy/>
  },
  {
    path : '/seafood',
    element : <SeaFood/>
  },
   {
    path : '/allproducts',
    element : <AllProducts/>
  },
   {
    path : '/vegetables',
    element : <Vegetables/>
  },
    ]
  }
  
])
  return (
    <>
   <RouterProvider router={allRoutes}/>
    </>
  )
}

export default App
