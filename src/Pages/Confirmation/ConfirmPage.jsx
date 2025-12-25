import React from 'react';
import { GiConfirmed } from "react-icons/gi";
import Button from '../../Components/Button/Button';

const ConfirmPage = () => {
  return (
    <div className='flex flex-col items-center justify-center m-24 gap-7'>
       
           <div className='flex items-center gap-5 text-3xl font-bold leading-3'>
            <GiConfirmed className='bg-green-600 text-white rounded-full border border-green-600' /> 
            <h1>Your Order Inquiry has been sent</h1>
            
           </div>
           <p className='text-lg font-semibold'>You will be notified about the product availability</p>

           <div className='flex gap-10'>
             <Button btnName={"Dashboard"}/>
             <Button btnName={"Products"}/>
           </div>    
    </div>
  )
}

export default ConfirmPage;
