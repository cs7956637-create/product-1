import React from 'react'
import { useParams } from 'react-router-dom'
import projects from '../data';
import { Link } from 'react-router-dom';

const ProductDetail = () => {
    const {id}=useParams();
 const product = projects.find(
    (item) => item.id === Number(id)
  );
   if (!product) {
    return <h1>Product Not Found</h1>
  }
console.log(product)
  return (
    <div>
        <div key={product.id} className='flex justify-center bg-green-600 m-5 p-3' >
            <div className='font-semibold'>
                <h1>Name:{product.name}</h1>
            <h1>category:{product.category}</h1>
            <h1>price:{product.price}</h1>
            <h1>rating:{product.rating}</h1>
            <h1>status:{product.status}</h1>
            <h1>teamSize:{product.teamSize}</h1>
           <Link to={"/product"}> <button className='bg-red-700 rounded-md p-2 m-2'>retun to product</button></Link>

            </div>
           
        </div>
    </div>
  )
}

export default ProductDetail