import React from 'react'
import Category from "../../Components/Category/Category";
import Path from "../../Components/Paths/Path";
import Button from "../../Components/Button/Button";
import AddressDetails from "../../Components/AddressDetails/AddressDetails";
import { MdKeyboardArrowDown } from "react-icons/md";


const Liner = () => {
 const path = "Home / Dashboard / Raffia World’s Collection / Liner";
  return (
   <div>
   {/* categories import krna padega */}
   <Category />

   {/* Path Define */}
   <div className="mt-10">
     <Path path={path} />
   </div>

   {/* Fabric - Raise Inquiry */}
   <div className="mt-10">
     <h1 className="text-center text-3xl font-semibold">
     Liner - Raise Inquiry
     </h1>
   </div>

   {/* form Area Started */}

   <form
     action=""
     className="w-[85%] mx-auto mt-20 text-lg mb-10 space-y-16"
   >

    {/* Size */}
    <div className=" flex justify-around  flex-col items-center gap-3 lg:flex-row">
          {/* Size */}
          <div className="flex flex-col text-gray-400 w-full lg:w-1/2 gap-5">
            <label htmlFor="Grammege"> Size</label>
            <input
              type="text"
              id="Grammege"
              className=" shadow-sm p-5 shadow-gray-300 h-14"
            />
          </div>

          {/* Weight */}
          <div className="flex w-full lg:w-1/3 justify-between gap-1 lg:gap-3">
            <div className="flex flex-col text-gray-400 w-3/4 gap-5">
              <label htmlFor="size"> Weight</label>
              <input
                type="text"
                id="size"
                className=" shadow-sm p-5 shadow-gray-300 h-14"
              />
            </div>
            <div className="mt-12 w-28 flex items-center shadow-sm shadow-gray-300">
              <input
                type="text"
                name=""
                id=""
                className=" px-2 lg:p-5 w-full h-14 focus:outline-none"
                placeholder="Unit"
              />
              <span className="right-2 top-3.5 lg:top-2.5 text-3xl text-gray-400 cursor-pointer">
                <MdKeyboardArrowDown />
              </span>
            </div>
          </div>
        </div>



     {/* Additional Details */}
     <div className="lg:w-[92%] mx-auto">
       <AddressDetails />
     </div>

     {/* buttons */}
     <center>
       {" "}
       <Button btnName={"Send Inquiry"} />
     </center>
   </form>
   </div>
  )
}

export default Liner;
