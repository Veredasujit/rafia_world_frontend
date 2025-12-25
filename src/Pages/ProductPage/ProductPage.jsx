import React from 'react'
import Category from '../../Components/Category/Category';
import { IoSearchOutline } from "react-icons/io5";
import Product from '../../Components/Product/Product';

const ProductPage = () => {


  const productData = [
    {
      id:1,
      productTitle:"Jumbo Bags",
      productImg:'./p1.png'
    },
    {
      id:2,
      productTitle:"Fabric",
      productImg:'./p2.png'
    },

    {
      id:3,
      productTitle:"Jumbo Bags",
      productImg:'./p3.png'
    },
    {
      id:4,
      productTitle:"Fabric",
      productImg:'./p4.png'
    },

    {
      id:5,
      productTitle:"Jumbo Bags",
      productImg:'./p1.png'
    },
    {
      id:6,
      productTitle:"Fabric",
      productImg:'./p2.png'
    },

    {
      id:7,
      productTitle:"Jumbo Bags",
      productImg:'./p3.png'
    },
    {
      id:8,
      productTitle:"Fabric",
      productImg:'./p4.png'
    },
    {
      id:9,
      productTitle:"Jumbo Bags",
      productImg:'./p1.png'
    },
    {
      id:10,
      productTitle:"Fabric",
      productImg:'./p2.png'
    },

    {
      id:11,
      productTitle:"Jumbo Bags",
      productImg:'./p3.png'
    },
    {
      id:12,
      productTitle:"Fabric",
      productImg:'./p4.png'
    },


  ]










  return (
    <div className='w-ful p-5 h-fit'>

     {/* category Sections */}
     <Category/>

     {/* Path Sections */}
     <div className='p-5  text-gray-400 font-semibold text-center md:text-left'>
        <h1>Home/ Dashboard / Listed Products</h1>
     </div>

     {/* Listed Product with Search Box */}
     <div className='flex justify-between px-3 lg:w-[58%] lg:float-right lg:py-5'>
        <h1 className='text-lg md:text-3xl font-semibold md:px-3'>Listed products</h1>
        <div className='relative w-1/2 lg:w-1/3'>
          <input type="text" placeholder='Search' className='w-[90%] px-8 py-1 text-lg' />
          <div className='absolute top-2 left-1 text-xl text-gray-400'>
             <IoSearchOutline/>
          </div>
        </div>
     </div>

     {/* Lists of Product Below */}
     <div className='grid md:grid-cols-2 justify-items-center lg:grid-cols-4 mt-10 lg:mt-28 gap-3 mb-28'>
      {
        productData.map((product)=>(
          <Product key={product.id} {...product}/>
          ))
      }
     </div>
      
    </div>
  )
}

export default ProductPage;
