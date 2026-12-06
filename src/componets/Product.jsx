
import React from 'react';
import projects from '../data';
import { Link } from 'react-router';

const Product = () => {
  console.log(projects)
  return (
    <div className='bg-yellow-400 p-2'>
      {projects.map((item) => (
        <div key={item.id} className='bg-white gap-3 m-3 p-2 rounded-md  font-bold'>
          <h1> Name:{item.name}</h1>
          <p>Category:{item.category}</p>
          <p>Price:{item.price}</p>
          <p>Status:{item.status}</p>
          <Link to={`/product/${item.id}`} className='bg-red-600 rounded-lg p-1 m-2 flex justify-center'>viwe</Link>
        </div>
      ))}
    </div>
  );
};

export default Product;
