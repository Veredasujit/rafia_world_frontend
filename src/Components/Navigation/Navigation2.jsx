import React from 'react'
import logo from '../../../public/logo.svg';
import person from '../../../public/person.svg';

const Navigation2 = () => {
  return (
    <div>
      {/* Navigation  Bar */}
      <div className='container w-11/12 mx-auto mt-10 h-24 shadow-md shadow-gray-200 flex justify-between items-center p-10 rounded-sm'>
          {/* searchBar */}
          <div className='relative'>
            <input type="text" placeholder='Search' className=' px-8 h-12 w-40'/>
            <i className="ri-search-line absolute left-0 bottom-1.5 text-2xl"></i>
          </div>

          {/* logo */}
          <div className='mr-36'>
            <img src={logo} alt="" />
          </div>

          {/* Person Logo */}
          <div>
            <img src={person} alt="" />
          </div>

        </div>
    </div>
  )
}

export default Navigation2;
