import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {createBrowserRouter,RouterProvider} from 'react-router-dom'
import Home from './components/Home'
import Login from './components/Login'
import Register from './components/Register'
import Product from './components/Product'
import NotFound from './components/NotFound'
import ProductDetail from './components/ProductDetail'

const routes=createBrowserRouter([
  {path:"",element:<Home/>},
  {path:"login",element:<Login/>},
  {path:"register",element:<Register/>},
  {path:"products",element:<Product/>},
  {path:"products/:id",element:<ProductDetail/>},
  {path:"*",element:<NotFound/>}
])


function App() {

  return (
    <>
     <RouterProvider router={routes}/>
    </>
  )
}

export default App
