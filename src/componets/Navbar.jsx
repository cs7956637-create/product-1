import React from 'react'
import { Link } from 'react-router'

const Navbar = () => {
  return (

    <div className=' bg-blue-600  flex justify-around font-bold'>
     <Link to={"/"} className=''>Home</Link>
     <Link to={"/about"}>About</Link>
     <Link to={"/product"}>Product</Link>


    </div>
  )
}

export default Navbar