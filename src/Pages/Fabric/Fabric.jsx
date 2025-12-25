import React from 'react';
import Category from '../../Components/Category/Category';
import Path from '../../Components/Paths/Path';
import { MdKeyboardArrowDown } from "react-icons/md";
import Button from '../../Components/Button/Button';
import AddressDetails from '../../Components/AddressDetails/AddressDetails';


const Fabric = () => {

 const path = "Home / Dashboard / Raffia World’s Collection / Fabric";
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
          <h1 className='text-center text-3xl font-semibold' >Fabric - Raise Inquiry</h1>
        </div>


        {/* form Area Started */}

        <form action="" className=' w-[85%] mx-auto mt-20 text-lg mb-10 space-y-14'>
          {/* size and  Grammege */}
          <div className=' flex justify-around  flex-col items-center gap-3 lg:flex-row'>
            {/* size */}
            <div className='flex w-full lg:w-2/4 justify-between gap-2'>
                <div className='flex flex-col text-gray-400 w-3/4 gap-5'>
                    <label htmlFor="size"> Size</label>
                    <input type="text" id='size' className=' shadow-sm p-5 shadow-gray-300 h-14' />
                </div>
                <div className='mt-12 w-28 relative'>
                  <span className='absolute right-2 top-2.5 text-3xl text-gray-400'><MdKeyboardArrowDown/></span>
                  <input type="text" name="" id="" className='shadow-sm shadow-gray-300 p-5 w-full h-14' placeholder='Unit'/>
                </div>
            </div>
            {/* Grammage */}
            <div className='flex flex-col text-gray-400 w-full lg:w-1/3 gap-5'>
                    <label htmlFor="Grammege"> Grammege</label>
                    <input type="text" id='Grammege' className=' shadow-sm p-5 shadow-gray-300 h-14' />
            </div>

          </div>

          {/* Lamination , Type,  Mesh below code */}
          <div className=' flex justify-around gap-10 lg:gap-0 flex-col  lg:flex-row'>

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
            <div className='flex flex-col text-gray-400  w-full lg:w-1/4 gap-5'>
              <label htmlFor="size"> Type</label>

            <div className='relative'>
              <span className='absolute right-20 top-2 text-3xl p-1'><MdKeyboardArrowDown/></span>
              <input type="text" id='size' className=' shadow-sm p-5 shadow-gray-300 h-12' />
            </div>
            </div>

              {/* Mesh */}
              <div className='flex flex-col text-gray-400 w-full lg:w-1/4 gap-5 h-20'>
                <span>Mesh</span>
                <div className='space-x-5'>
                <label htmlFor="yes"> M:</label>
                  <input type="text" id='yes' className='h-10 w-10 p-2 shadow-sm shadow-gray-300' />
                 
                  <label htmlFor="no"> H</label>
                  <input type="text" id='no'  className='w-10 h-10 p-2 shadow-sm shadow-gray-300' />
                 
                </div>
              </div>

          </div>

          
          {/* Colour and strength */}
          <div className='flex justify-around gap-10 flex-col lg:flex-row'>
            {/* Colour */}
            <div className='flex flex-col text-gray-400  lg:w-2/5 gap-5'>
              <label htmlFor="Grammege"> Colour</label>
              <input type="text" id='Grammege' className=' shadow-sm p-5 shadow-gray-300 h-14' />
            </div>

            {/* strength */}
            <div className='flex flex-col text-gray-400 lg:w-2/5 gap-5'>
              <label htmlFor="Grammege"> Strength</label>
              <input type="text" id='Grammege' className=' shadow-sm p-5 shadow-gray-300 h-14' />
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

export default Fabric;
