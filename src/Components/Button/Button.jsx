import React from 'react'

const Button = ({btnName}) => {
  return (
    <div>
      <button className='bg-black rounded-sm text-white px-6 py-5 text-xl font-semibold hover:bg-[#6b6b6b]'>{btnName}</button>
    </div>
  )
}

export default Button;
