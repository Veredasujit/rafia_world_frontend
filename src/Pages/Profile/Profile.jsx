import React from 'react';
import Path from "../../Components/Paths/Path";

const Profile = () => {
  return (
    <div>
     <div className="mx-1 my-10">
        <Path path={"Home / Dashboard / Raffia World’s Collection / Profile"} />
      </div>

      <div className='w-[85%] mx-auto shadow-sm shadow-gray-300 p-5 lg:px-10 space-y-16  mb-10'>

       {/* Profile */}
       <div className='flex flex-col items-center gap-3 lg:flex-row w-full'>
         <div className='w-1/2 flex  flex-col justify-center items-center gap-1'>
               <img src="./man.png" alt="" className='mt-10' />
               <button className='font-bold text-base'>Upload photo</button>
         </div>
         <div className=' lg:w-1/2 flex flex-col justify-center items-start lg:gap-7'>
           <div className='flex justify-around gap-[9.5rem]'>
              <span>Name :</span>
              <span className='shadow-sm shadow-gray-300 lg:w-56 px-4 p-2'>Preet Sharma</span>
           </div>
           <div className='flex justify-around gap-[7.5rem]'>
              <span>Mobile No :</span>
              <span className='shadow-sm shadow-gray-300 lg:w-56 px-4 p-2 '>7869405392</span>
           </div>
           <div className='flex justify-around gap-10'>
              <span>Alternative Mobile No :</span>
              <span className='shadow-sm shadow-gray-300 lg:w-56 px-4 p-2'>7869405392</span>
           </div>
           <div className='flex justify-around gap-36'>
              <span>Emai Id :</span>
              <span className='shadow-sm shadow-gray-300 lg:w-56 px-4 p-2 '>abc@gmail.com</span>
           </div>
           <div className='flex justify-around gap-16'>
              <span>Alternative Emai Id :</span>
              <span className='shadow-sm shadow-gray-300 lg:w-56 px-4 p-2'>abc@gmail.com</span>
           </div>

         </div>

       </div>

       {/* Your recent orders */}
       <div className='space-y-10'>
         <div className='flex justify-between font-semibold lg:text-xl'>
            <h1>Your recent orders</h1>
            <button className='text-base'>Post New Requirement</button>
         </div>


         {/* 1st The Trading Company */}
         <div className='flex flex-col md:flex-row gap-3 justify-between font-semibold'>
            <div className='flex gap-2'>
             <img src="./Trading.png" className='w-16 h-16' alt="" />
             <div className='text-base'>
              <p>The Trading Company</p>
              <p className='text-xs'>(+91) 5347829493</p>
              <p className='text-xs'>Kolkata, India</p>

             </div>

            </div>
             
            <span>Delivered on : 12th January,2024</span>
            <span>Purchased Products : Jumbo Bag | Liner</span>
            <button className='bg-black text-white text-sm h-10 w-28'>View Details</button>
         </div>

         
         {/* 2st The Trading Company */}
         <div className='flex justify-between flex-col md:flex-row gap-3 font-semibold'>
            <div className='flex gap-2'>
             <img src="./Trading.png" className='w-16 h-16' alt="" />
             <div className='text-base'>
              <p>The Trading Company</p>
              <p className='text-xs'>(+91) 5347829493</p>
              <p className='text-xs'>Kolkata, India</p>

             </div>

            </div>
             
            <span>Delivered on : 12th January,2024</span>
            <span>Purchased Products : Jumbo Bag | Liner</span>
            <button className='bg-black text-white text-sm h-10 w-28'>View Details</button>
         </div>



       </div>


      </div>
    </div>
  )
}

export default Profile;
