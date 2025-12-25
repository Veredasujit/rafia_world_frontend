import React from 'react'
import Carsouel from './Carsouel';



const FeatureProduct = () => {
  return (
    <div>
       <div className='container w-full mx-auto space-y-12 mt-10'>
          <h1 className=' text-center text-3xl font-semibold'>Featured Products</h1>
          {/* image slider */}
          
            <Carsouel/>

        </div>
    </div>
  )
}

export default FeatureProduct;
