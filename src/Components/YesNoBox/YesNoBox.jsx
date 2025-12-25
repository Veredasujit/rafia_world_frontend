import React from 'react'

const YesNoBox = ({title}) => {
  return (
   <div className='flex flex-col w-full lg:w-1/4 text-gray-400 gap-5'>
    <span>{title}</span>
    <div className='space-x-7 px-10'>
      <input type="radio" id='yes' name='Lamination' value={"yes"} className='w-4 h-4' />
      <label htmlFor="yes"> Yes</label>

      <input type="radio" id='no' name='Lamination' value={"No"} className='w-4 h-4' />
      <label htmlFor="no"> No</label>
    </div>
 </div>
  )
}

export default YesNoBox;
