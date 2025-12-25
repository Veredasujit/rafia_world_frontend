import React from 'react';
import Category from '../../Components/Category/Category';
import Path from '../../Components/Paths/Path';
import { MdKeyboardArrowDown } from "react-icons/md";
import Button from '../../Components/Button/Button';
import AddressDetails from '../../Components/AddressDetails/AddressDetails';


const PPWoven = () => {
 const path = "Home / Dashboard / Raffia World’s Collection / PP Woven Bags";
  return (
   <div>
   {/* categories import krna padega */}
   <Category/>

  {/* Path Define */}
   <div className='mt-10'>
   <Path path={path}/>
   </div>

   {/* Fabric - Raise Inquiry */}
   <div className='mt-10'>
     <h1 className='text-center text-3xl font-semibold' >Fabric - PP Woven Bags</h1>
   </div>


   {/* form Area Started */}

   <form action="" className='w-[85%] mx-auto mt-20 text-lg mb-10 space-y-14'>
     {/* Colour and  Weight */}
     <div className=' flex justify-around  flex-col items-center gap-3 lg:flex-row'>
        {/* Colour */}
        <div className='flex flex-col text-gray-400 w-full lg:w-1/2 gap-5'>
               <label htmlFor="Grammege"> Colour</label>
               <input type="text" id='Grammege' className=' shadow-sm p-5 shadow-gray-300 h-14' />
       </div>
       
       
       {/* Weight */}
       <div className='flex w-full lg:w-1/3 justify-between gap-1 lg:gap-3'>
           <div className='flex flex-col text-gray-400 w-3/4 gap-5'>
               <label htmlFor="size"> Weight</label>
               <input type="text" id='size' className=' shadow-sm p-5 shadow-gray-300 h-14' />
           </div>
           <div className='mt-12 w-28 relative'>
             <span className='absolute right-2 top-3.5 lg:top-2.5 text-3xl text-gray-400'><MdKeyboardArrowDown/></span>
             <input type="text" name="" id="" className='shadow-sm shadow-gray-300 px-2 lg:p-5 w-full h-14' placeholder='Unit'/>
           </div>
       </div>

     </div>

     {/* Lamination , Type,  Mesh below code */}
     <div className=' flex justify-around gap-10 lg:gap-0 flex-col lg:flex-row'>

       {/* Lamination */}
         <div className='flex flex-col w-full lg:w-1/4 text-gray-400 gap-5'>
           <span>Lamination</span>
           <div className='space-x-7 px-10'>
             <input type="radio" id='yes' name='Lamination' value={"yes"} className='w-4 h-4' />
             <label htmlFor="yes"> Yes</label>

             <input type="radio" id='no' name='Lamination' value={"No"} className='w-4 h-4' />
             <label htmlFor="no"> No</label>
           </div>
         </div>

       {/* Type */}
       <div className='flex flex-col text-gray-400   w-full lg:w-1/4 gap-5'>
         <label htmlFor="size"> Type</label>

       <div className='relative'>
         <span className='absolute right-2 top-2 text-3xl p-1'><MdKeyboardArrowDown/></span>
         <input type="text" id='size' className=' shadow-sm p-5 w-full shadow-gray-300 h-12' />
       </div>
       </div>

         {/* Size */}
         <div className='flex flex-col text-gray-400 w-full lg:w-1/4 gap-5 h-20'>
           <span>Size</span>
           <div className='space-x-5'>
           <label htmlFor="yes"> M:</label>
             <input type="text" id='yes' className='h-10 w-10 p-2 shadow-sm shadow-gray-300' />
            
             <label htmlFor="no"> H</label>
             <input type="text" id='no'  className='w-10 h-10 p-2 shadow-sm shadow-gray-300' />
            
           </div>
         </div>

     </div>


     {/* Print , Thread Colour below code */}
        <div className=' flex justify-around gap-10 lg:gap-0 flex-col lg:flex-row'>

     {/* Print */}
       <div className='flex flex-col w-full lg:w-1/5 text-gray-400 gap-5'>
         <span>Print</span>
         <div className='space-x-7 px-10'>
           <input type="radio" id='yes' name='Lamination' value={"yes"} className='w-4 h-4' />
           <label htmlFor="yes"> Yes</label>

           <input type="radio" id='no' name='Lamination' value={"No"} className='w-4 h-4' />
           <label htmlFor="no"> No</label>
         </div>
       </div>

        {/* Upload Picture */}
        <div className='flex flex-col text-gray-400 w-full lg:w-1/4 gap-5 mt-12'> 
        <div className='relative'>
          <span className='absolute left-0 top-2 font-semibold text-sm px-3 py-1'>Upload Picture</span>
          <input type="text" id='size' className=' shadow-sm p-5 w-full shadow-gray-300 h-14' />
        </div>
        </div>

         {/*Thread Colour */}
         <div className='flex flex-col text-gray-400 w-full lg:w-1/3 gap-5'>
               <label htmlFor="Grammege">Thread Colour</label>
               <input type="text" id='Grammege' className=' shadow-sm p-5 shadow-gray-300 h-14' />
         </div>
        </div>

     
     {/* Mouth Hemming*/}
     <div className='lg:ml-12 w-full'>
       <div className='flex flex-col w-full lg:w-1/5 text-gray-400 gap-5'>
           <span>Mouth Hemming</span>
           <div className='space-x-7 px-10'>
             <input type="radio" id='yes' name='Lamination' value={"yes"} className='w-4 h-4' />
             <label htmlFor="yes"> Yes</label>

             <input type="radio" id='no' name='Lamination' value={"No"} className='w-4 h-4' />
             <label htmlFor="no"> No</label>
           </div>
        </div>

     </div>


     {/* Additional Details */}
     <div className='lg:w-[92%] mx-auto'>

       <AddressDetails/>
     </div>


     {/* buttons */}
     <center> <Button btnName={"Send Inquiry"}/></center>


   </form>
 
</div>
  )
}

export default PPWoven;
