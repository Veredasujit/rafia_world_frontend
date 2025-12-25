import React from "react";
import Category from "../../Components/Category/Category";
import Path from "../../Components/Paths/Path";
import { MdKeyboardArrowDown } from "react-icons/md";
import Button from "../../Components/Button/Button";
import AddressDetails from "../../Components/AddressDetails/AddressDetails";
import YesNoBox from "../../Components/YesNoBox/YesNoBox";

const CarryBag = () => {
 const path = "Home / Dashboard / Raffia World’s Collection / Carry Bags";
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
          Carry Bags - Raise Inquiry
        </h1>
      </div>

      {/* form Area Started */}

      <form
        action=""
        className="w-[85%] mx-auto mt-20 text-lg mb-10 space-y-16"
      >
        {/* Upload Sample Picture , Print */}
        <div className=" flex justify-around w-[90%] mx-auto flex-col items-center gap-y-7 gap-x-20 lg:flex-row">
          {/* Upload Sample Picture */}
          <div className="flex flex-col text-gray-400 w-full lg:w-1/2 gap-5">
            <label htmlFor="Grammege">Upload Sample Picture</label>
            <input
              type="text"
              id="Grammege"
              className=" shadow-sm p-5 shadow-gray-300 h-14"
            />
          </div>

          {/* Weight */}
          <div className=" w-full lg:w-1/2">
            <div className="flex flex-col text-gray-400 w-full gap-5">
              <label htmlFor="size"> Print</label>
              <input
                type="text"
                id="size"
                className=" shadow-sm p-5 shadow-gray-300 h-14"
              />
            </div>
          </div>
        </div>

        {/* Size and cut */}
        <div className=" flex w-[90%] mx-auto justify-around lg:gap-48 md:gap-28 gap-12 flex-col lg:flex-row">
          {/* Size */}
          <div className="flex flex-col text-gray-400 w-full lg:w-1/2 gap-5 h-20">
            <span>Size</span>
            <div className="space-x-7">
              <label htmlFor="yes"> M:</label>
              <input
                type="text"
                id="yes"
                className="h-14 w-24 p-2 shadow-sm shadow-gray-300"
              />

              <label htmlFor="no"> H: </label>
              <input
                type="text"
                id="no"
                className="w-24 h-14 p-2 shadow-sm shadow-gray-300"
              />
            </div>
          </div>

         {/* Cuts */}
         <div className="w-full lg:w-1/3">
            <div className="flex flex-col w-full  text-gray-400 gap-7">
              <span>Cut</span>
              <div className="space-x-7 px-10">
                <input
                  type="radio"
                  id="yes"
                  name="Lamination"
                  value={"yes"}
                  className="w-4 h-4"
                />
                <label htmlFor="yes"> D-Cut :</label>

                <input
                  type="radio"
                  id="no"
                  name="Lamination"
                  value={"No"}
                  className="w-4 h-4"
                />
                <label htmlFor="no"> W-Cut :</label>
              </div>
            </div>
          </div>
        </div>

        {/* Gusset  below code */}
        <div className=" flex lg:gap-10 lg:px-16 px-5 flex-col lg:flex-row w-[90%]">
          {/* Gusset */}
          <YesNoBox title={"Gusset"} />

          {/* Specify Size */}
          <div className="flex flex-col text-gray-400  mt-12  w-full lg:w-1/4 gap-5">
            <div className="relative">
              <span className="absolute left-3 top-2 text-base p-1">
                Specify Size
              </span>
              <input
                type="text"
                id="size"
                className=" shadow-sm p-5 w-full shadow-gray-300 h-14"
              />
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

export default CarryBag;
