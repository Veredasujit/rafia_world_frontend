import React from 'react'
import Path from '../../Components/Paths/Path';
import Button from '../../Components/Button/Button';
import Product from '../../Components/Product/Product';


const ProductDetails = () => {

 const path = "Home / Dashboard / Raffia World’s Collection / Jumbo Bags / Black Fabric Material";

 const imagepath = [
  {
   id:1,
   imgurl:"./bag2.png"
  },
  {
   id:2,
   imgurl:"./bag3.png"
  },
  {
   id:3,
   imgurl:"./bag1.png"
  }, {
   id:4,
   imgurl:"./bag4.png"
  },
 ]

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
 }
 ]



  return (
    <div>

      {/* Path Define */}
      <div className='mt-10'>
        <Path path={path}/>
      </div>

      {/* Product Details Sections */}
      <div className=' flex mt-10 w-[85%] mx-auto gap-5 p-10 flex-col lg:flex-row'>
          {/* Image Gallery section */}
          <div className='grid grid-cols-2 gap-3'>
              {
                imagepath.map((img)=>(
                 <img src={img.imgurl} className='w-[300px] md:h-[350px] rounded-sm' alt="" />
                 ))
              }
          </div>  
       
          {/* Product details */}
          <div className=' flex flex-col gap-10 lg:gap-28 text-left p-3'>

              {/* title */}
            <div className=' space-y-3'>
              <h1 className='text-2xl font-semibold'>Carry Bag</h1>
              <h3 className=' text-gray-500 text-lg'>Black Fabric Material</h3>
            </div>
             
             {/* Description */}
             <div className='space-y-3'>
               <h1 className='text-2xl font-semibold'>Description</h1>
               <div className='space-x-10'>
                 <h1 className=' text-gray-500 text-lg'>Size: <span className='text-black'> 90 X  90  cm</span></h1>
               
               </div>

               <div className='space-x-10'>
                 <h1 className=' text-gray-500 text-lg'>Gusset: <span className='text-black'>No</span></h1> 
               </div>

               <div className='space-x-10'>
                 <h1 className=' text-gray-500 text-lg'>Cut: <span className='text-black'>D-Cut</span></h1>
               </div>
             </div>
              

             {/* Send inquiry and Save product buttons */}
              <div className='flex gap-5 flex-col md:flex-row'>
               <Button btnName={"Send Inquiry"}/>
               <Button btnName={"Save Product"}/>
              </div>


          </div>

       
         
      </div>


      {/* View Similar Deals */}
      <div className='mt-28'>
        <h1 className='text-center text-3xl font-bold' >View Similar Deals</h1>
        {/* Lists of Product Below */}
        <div className='grid md:grid-cols-2 justify-items-center lg:grid-cols-4  mt-10 gap-3 mb-28'>
         {
           productData.map((product)=>(
             <Product key={product.id} {...product}/>
             ))
         }
        </div>
      </div>


    </div>
  )
}

export default ProductDetails;
