import React from "react";
import Category from "../../Components/Category/Category";
import Path from "../../Components/Paths/Path";
import { MdKeyboardArrowDown } from "react-icons/md";
import Button from "../../Components/Button/Button";
import AddressDetails from "../../Components/AddressDetails/AddressDetails";
import YesNoBox from "../../Components/YesNoBox/YesNoBox";

const BoxBag = () => {
  const path = "Home / Dashboard / Raffia World’s Collection / Box Bags";

  return (
    <div>
      <Category />

      {/* Path */}
      <div className="mt-10">
        <Path path={path} />
      </div>

      {/* Title */}
      <div className="mt-10">
        <h1 className="text-center text-3xl font-semibold">
          Box Bags – Raise Inquiry
        </h1>
      </div>

      {/* Form */}
      <form className="w-[85%] mx-auto mt-20 text-lg mb-10 space-y-16">

        {/* Size & Weight */}
        <div className="flex flex-col lg:flex-row gap-10">
          {/* Size */}
          <div className="flex flex-col text-gray-400 w-full lg:w-1/2 gap-5">
            <label>Size</label>
            <input className="shadow-sm p-5 shadow-gray-300 h-14" />
          </div>

          {/* Weight */}
          <div className="flex w-full lg:w-1/2 gap-3">
            <div className="flex flex-col text-gray-400 w-3/4 gap-5">
              <label>Weight</label>
              <input className="shadow-sm p-5 shadow-gray-300 h-14" />
            </div>
            <div className="mt-12 w-28 relative">
              <span className="absolute right-2 top-2.5 text-3xl text-gray-400">
                <MdKeyboardArrowDown />
              </span>
              <input
                className="shadow-sm shadow-gray-300 p-5 w-full h-14"
                placeholder="Unit"
              />
            </div>
          </div>
        </div>

        {/* Colour & Print */}
        <div className="flex flex-col lg:flex-row gap-10">
          {/* Colour */}
          <div className="flex flex-col text-gray-400 w-full lg:w-1/3 gap-5">
            <label>Colour</label>
            <input className="shadow-sm p-5 shadow-gray-300 h-14" />
          </div>

          {/* Print */}
          <YesNoBox title={"Print"} />

          {/* Upload Image */}
          <div className="flex flex-col text-gray-400 w-full lg:w-1/3 gap-5">
            <label>Upload Sample</label>
            <input className="shadow-sm p-5 shadow-gray-300 h-14" />
          </div>
        </div>

        {/* Handle & Lamination */}
        <div className="flex flex-col lg:flex-row gap-10">
          <YesNoBox title={"Handle"} />
          <YesNoBox title={"Lamination"} />
        </div>

        {/* Address */}
        <div className="lg:w-[92%] mx-auto">
          <AddressDetails />
        </div>

        {/* Button */}
        <center>
          <Button btnName={"Send Inquiry"} />
        </center>
      </form>
    </div>
  );
};

export default BoxBag;
