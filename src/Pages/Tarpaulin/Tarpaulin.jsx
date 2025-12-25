import React from 'react'
import Category from "../../Components/Category/Category";
import Path from "../../Components/Paths/Path";
import { MdKeyboardArrowDown } from "react-icons/md";
import Button from "../../Components/Button/Button";
import AddressDetails from "../../Components/AddressDetails/AddressDetails";
import YesNoBox from "../../Components/YesNoBox/YesNoBox";

const Tarpaulin = () => {
 const path = "Home / Dashboard / Raffia World’s Collection / Tarpaulin";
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
     Tarpaulin - Raise Inquiry
     </h1>
   </div>

   {/* form Area Started */}

   <form
     action=""
     className="w-[85%] mx-auto mt-20 text-lg mb-10 space-y-16"
   >
     {/* Size , GSM */}
     <div className=" flex justify-around w-[90%] mx-auto flex-col items-center gap-y-7 gap-x-20 lg:flex-row">
       {/* Size*/}
       <div className="flex flex-col text-gray-400 w-full lg:w-1/2 gap-5">
         <label htmlFor="Grammege">Size</label>
         <input
           type="text"
           id="Grammege"
           className=" shadow-sm p-5 shadow-gray-300 h-14"
         />
       </div>

       {/* GSM */}
       <div className=" w-full lg:w-1/2">
         <div className="flex flex-col text-gray-400 w-full gap-5">
           <label htmlFor="size"> GSM</label>
           <input
             type="text"
             id="size"
             className=" shadow-sm p-5 shadow-gray-300 h-14"
           />
         </div>
       </div>
     </div>

     {/*Colour */}
     <div className=" flex w-[90%] mx-auto justify-start lg:gap-48 md:gap-28 gap-12 flex-col lg:flex-row">
       {/* Colour */}
       <div className="flex flex-col text-gray-400 w-full gap-5  ">
         <span>Colour</span>
         <div className="flex flex-col md:flex-row gap-7 ">

          {/* Single */}
          <div className='space-x-3'>
              <input
                      type="radio"
                      id="yes"
                      name="Lamination"
                      value={"yes"}
                      className="w-4 h-4"
                    />
                 <label htmlFor="yes"> Single :</label>
                 <input
                   type="text"
                   id="yes"
                   className="h-14 w-24 p-2 shadow-sm shadow-gray-300"
                 />
          </div>


          {/* Double : */}
          <div className=' gap-3 flex items-center'>
               <input
                  type="radio"
                  id="yes"
                  name="Lamination"
                  value={"yes"}
                  className="w-4 h-4"
                />

                  <label htmlFor="no"> Double : </label>
                  <input
                    type="text"
                    id="no"
                    className=" w-20 lg:w-24 h-14 p-2 shadow-sm shadow-gray-300"
                  />
                   <input
                    type="text"
                    id="no"
                    className=" w-20 lg:w-24 h-14 p-2 shadow-sm shadow-gray-300"
                  />
          </div>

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

export default Tarpaulin;
