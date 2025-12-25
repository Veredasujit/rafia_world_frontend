import React from 'react'

const Product = ({productTitle, productImg}) => {
  return (
    <div className='relative'>
      <img src={productImg} alt="" />
      <div className='absolute bottom-5 text-white left-20 text-center space-y-3'>
        <h1 className='text-3xl font-bold'>{productTitle}</h1>
        <button className='bg-[#1E1E1E] px-5 py-3 text-sm rounded-sm hover:bg-[#505050]'>View Products</button>
      </div>
    </div>
  )
}

export default Product;
