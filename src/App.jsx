import React from 'react'
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from './componets/Home';
import About from './componets/About';
import Product from './componets/Product';
import Navbar from './componets/Navbar';
import ProductDetail from './componets/ProductDetail';

const App = () => {
  const router=createBrowserRouter([
    {
      path:"/",
      element:<div>
        <Navbar/>
         <Home/>
      </div>
     
    },
    {
      path:"/about",
      element:<div>
          <Navbar/>
        <About/>
      </div>
    },
    {
      path:"/product",
      element:
      <div>
          <Navbar/>
        <Product/>

      </div>
    },
    {
      path:"/product/:id",
      element:
      <div>
          <Navbar/>
       <ProductDetail/>

      </div>
    }

  ])
  return (
   <RouterProvider router={router}/>
  )
}

export default App