import React from 'react'

const AddressDetails = () => {
  return (
    <div className='space-y-10'>
         {/* Additional Details */}
          <div>
              <h1 className='font-semibold text-xl'>Additional Details</h1>
            </div>

            {/* Additional Details Input Section */}
            <div className='grid grid-cols-2 lg:grid-cols-3 justify-around gap-5'>
              <input type="text" className='w-full shadow-sm shadow-gray-300 px-5 py-3 h-14' placeholder='Address' />
              <input type="text" className='w-full shadow-sm shadow-gray-300 px-5 py-3 h-14' placeholder='Pincode' />
              <input type="text" className='w-full shadow-sm shadow-gray-300 px-5 py-3 h-14' placeholder='City, State' />
              <input type="text" className='w-full shadow-sm shadow-gray-300 px-5 py-3 h-14' placeholder='Price' />
              <input type="text" className='w-full shadow-sm shadow-gray-300 px-5 py-3 h-14' placeholder='Delivery Time' />
            </div>
    </div>
  )
}

export default AddressDetails;
