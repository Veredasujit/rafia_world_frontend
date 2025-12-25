import React from 'react';
import Navigation from '/B2B/Raffia World/B2bRaffiaWorld/src/Home/Navigation/Navigation';
import Footer from '/B2B/Raffia World/B2bRaffiaWorld/src/Footer/Footer';

const Register = () => {
  return (
    <>
    <Navigation/>

    <div className='w-4/5 mx-auto  m-10 p-2 space-y-16 text-center' >

        <h1 className='text-3xl font-semibold text-center'>Registration</h1>

        <div className='flex flex-col gap-3 w-1/2 mx-auto'>
            <input type="text" placeholder='Company Name' className='h-14 p-5 shadow-sm shadow-gray-500 rounded-sm' />
            <input type="text" placeholder='Nature of Company' className='h-14 p-5 shadow-sm shadow-gray-500 rounded-sm' />
            <input type="text" placeholder='Address' className='h-14 p-5  shadow-sm shadow-gray-500 rounded-sm'/>
            <div className='flex justify-between gap-2'>
                <input type="text" placeholder='pincode' className='h-14 p-5 w-1/3  shadow-sm shadow-gray-500 rounded-sm'/>
                <input type="text" placeholder='city' className='h-14 p-5 w-1/3 shadow-sm shadow-gray-500 rounded-sm'/>
                <input type="text" placeholder='state' className='h-14 p-5 w-1/3 shadow-sm shadow-gray-500 rounded-sm'/>
            </div>

            <div className='relative'>
                <input type="text" placeholder='Email' className='h-14 p-5 w-full  shadow-sm shadow-gray-500 rounded-sm'/>
                <button className='absolute right-5 top-2 font-bold p-2'>Verify</button>
            </div>
           
        </div>

        <div className='flex  justify-center'>
        <button className='bg-black text-white w-1/5 h-16 text-lg p-2'>Register</button>
        </div>

       

    </div>

    <Footer/>
    </>
  )
}

export default Register
