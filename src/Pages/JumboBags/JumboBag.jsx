import React from "react";
import Category from "../../Components/Category/Category";
import Path from "../../Components/Paths/Path";
import { MdKeyboardArrowDown } from "react-icons/md";
import Button from "../../Components/Button/Button";
import AddressDetails from "../../Components/AddressDetails/AddressDetails";
import YesNoBox from "../../Components/YesNoBox/YesNoBox";

const JumboBag = () => {
  const path = "Home / Dashboard / Raffia World’s Collection / Jumbo Bags";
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
          {" "}
          Jumbo Bags - Raise Inquiry
        </h1>
      </div>

      {/* form Area Started */}

      <form
        action=""
        className="w-[85%] mx-auto mt-20 text-lg mb-10 space-y-16"
      >
        {/* Upload Picture */}
        <div className=" flex justify-around  flex-col items-center gap-3 lg:flex-row">
          {/* Colour */}
          <div className="flex flex-col text-gray-400 w-full lg:w-1/2 gap-5">
            <label htmlFor="Grammege"> Upload Picture</label>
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
            <div className="mt-12 w-28 relative">
              <span className="absolute right-2 top-3.5 lg:top-2.5 text-3xl text-gray-400">
                <MdKeyboardArrowDown />
              </span>
              <input
                type="text"
                name=""
                id=""
                className="shadow-sm shadow-gray-300 px-2 lg:p-5 w-full h-14"
                placeholder="Unit"
              />
            </div>
          </div>
        </div>

        {/* Size and Linear */}
        <div className=" flex justify-around gap-48 md:gap-28 lg:gap-0 flex-col lg:flex-row">
          {/* Size */}
          <div className="flex flex-col text-gray-400 w-full lg:w-1/2 gap-5 h-20">
            <span>Size</span>
            <div className="space-x-7 space-y-7">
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
              <label htmlFor="no"> L: </label>
              <input
                type="text"
                id="no"
                className="w-24 h-14 p-2 shadow-sm shadow-gray-300"
              />
            </div>
          </div>

          {/* Liner */}
          <div className="flex flex-col text-gray-400   w-full lg:w-1/3 gap-5">
            <label htmlFor="size"> Liner</label>

            <div>
              <input
                type="text"
                id="size"
                className=" shadow-sm p-5 w-full shadow-gray-300 h-12"
              />
            </div>
          </div>
        </div>

        {/* Spout ,Colour below code */}
        <div className=" flex justify-around gap-10 lg:gap-0 flex-col lg:flex-row">
          {/* Spout */}
          <YesNoBox title={"Spout"} />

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

          {/* Liner */}
          <div className="flex flex-col text-gray-400   w-full lg:w-1/3 gap-5">
            <label htmlFor="size"> Colour</label>

            <div>
              <input
                type="text"
                id="size"
                className=" shadow-sm p-5 w-full shadow-gray-300 h-14"
              />
            </div>
          </div>
        </div>

        {/* Duffle Top , Number of Printed Sides, Upload Picture below code */}
        <div className=" flex justify-around gap-10 lg:gap-0 flex-col lg:flex-row">
          {/* Duffle Top */}
          <YesNoBox title={"Duffle Top"} />

          {/* Number of Printed Sides */}
          <div className="w-full lg:w-1/3">
            <div className="flex flex-col w-full  text-gray-400 gap-7">
              <span>Number of Printed Sides</span>
              <div className="space-x-7 px-10">
                <input
                  type="checkbox"
                  id="yes"
                  name="Lamination"
                  value={"yes"}
                  className="w-4 h-4"
                />
                <label htmlFor="yes"> Front</label>

                <input
                  type="checkbox"
                  id="no"
                  name="Lamination"
                  value={"No"}
                  className="w-4 h-4"
                />
                <label htmlFor="no"> Back</label>
              </div>
            </div>
          </div>
          {/* Upload Picture */}
          <div className="flex flex-col text-gray-400 w-full lg:w-1/4 gap-5 mt-10">
            <div className="relative">
              <span className="absolute left-0 top-2 font-semibold text-sm px-3 py-1">
                Upload Picture
              </span>
              <input
                type="text"
                id="size"
                className=" shadow-sm p-5 w-full shadow-gray-300 h-14"
              />
            </div>
          </div>
        </div>

        {/* A4 Pocket ,Number of Loops, Placement of Loops below code */}
        <div className=" flex justify-around gap-10 lg:gap-0 flex-col lg:flex-row">
          {/* A4 Pocket */}
          <YesNoBox title={"A4 Pocket"} />

          {/* Number of Loops*/}
          <div className="flex flex-col text-gray-400   w-full lg:w-1/3 gap-5">
            <label htmlFor="size"> Number of Loops</label>

            <div>
              <input
                type="text"
                id="size"
                className=" shadow-sm p-5 w-full shadow-gray-300 h-14"
              />
            </div>
          </div>

          {/* Placement of Loops */}
          <div className="flex flex-col text-gray-400 w-full lg:w-1/4 gap-5">
            <label htmlFor="size"> Placement of Loops</label>
            <div className="relative">
              <span className="absolute left-3 top-2 text-base p-1">
                Specify
              </span>
              <input
                type="text"
                id="size"
                className=" shadow-sm p-5 w-full shadow-gray-300 h-14"
              />
            </div>
          </div>
        </div>

        {/* Bottom ,Discharge Spout :, Size */}
        <div className=" flex justify-around gap-10 lg:gap-0 flex-col lg:flex-row">
          {/* Bottom */}
          <YesNoBox title={"Bottom"} />


           {/* Discharge Spout : */}
           <YesNoBox title={"Discharge Spout :"} />

          {/* Size*/}
          <div className="flex flex-col text-gray-400 mt-10 w-full lg:w-1/4 gap-5">
            <div className="relative">
              <span className="absolute left-3 top-2 text-base p-1">
              Size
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
  );
};

export default JumboBag;
