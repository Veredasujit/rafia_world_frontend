import React from "react";
import { HiArrowLongRight } from "react-icons/hi2";
import { MdKeyboardArrowRight } from "react-icons/md";
import { Link } from "react-router-dom";

const Dashboard = () => {
  return (
    <div className="w-11/12 mx-auto">
      {/* Path Sections  and DashBoard*/}
      <div className="text-gray-400 font-semibold text-center md:text-left py-3">
        <h1>Home / Dashboard</h1>
        <h1 className="text-center text-3xl font-bold text-black">Dashboard</h1>
      </div>

      {/* Recent Inquries and Recevied  Proposals Here basically I am going to use Grid  */}
      <div className="md:w-11/12 mx-auto grid lg:grid-cols-2 gap-12 mt-10 mb-10">
        {/* Recent Inquries Box */}
        <div className="shadow-md shadow-gray-300 p-5 space-y-3">
          {/* REcent Queries and more buttons */}
          <div className="flex justify-end gap-40">
            <h1 className="text-center text-xl font-semibold text-black">
              Recent Inquiries
            </h1>
            <button className="flex items-center text-gray-500">
              More
              <HiArrowLongRight className="mt-1" />
            </button>
          </div>

          {/* Inquiry Edit Collection */}
          <div className="w-11/12 mx-auto space-y-3">
            {/* 1st content */}
            <div className="flex items-center justify-between">
              {/* images or avtar The Trading Company  */}
              <div className="flex items-center gap-5">
                {/* images or avtar */}
                <div className="w-14 h-14">
                  <img src="./Trading.png" alt="" />
                </div>

                {/* The Trading Company */}
                <div>
                  <h1>The Trading Company</h1>
                  <p className="text-xs">Submitted on : 12th January,2024</p>
                </div>
              </div>

              <div>
                <button className="bg-black text-white font-semibold px-3 py-2">
                  Edit Inquiry
                </button>
              </div>
            </div>

            {/* 2st content */}
            <div className="flex items-center justify-between">
              {/* images or avtar The Trading Company  */}
              <div className="flex items-center gap-5">
                {/* images or avtar */}
                <div className="w-14 h-14">
                  <img src="./Trading.png" alt="" />
                </div>

                {/* The Trading Company */}
                <div>
                  <h1>The Trading Company</h1>
                  <p className="text-xs">Submitted on : 12th January,2024</p>
                </div>
              </div>

              <div>
                <button className="bg-black text-white font-semibold px-3 py-2">
                  Edit Inquiry
                </button>
              </div>
            </div>

            {/* 3st content */}
            <div className="flex items-center justify-between">
              {/* images or avtar The Trading Company  */}
              <div className="flex items-center gap-5">
                {/* images or avtar */}
                <div className="w-14 h-14">
                  <img src="./Trading.png" alt="" />
                </div>

                {/* The Trading Company */}
                <div>
                  <h1>The Trading Company</h1>
                  <p className="text-xs">Submitted on : 12th January,2024</p>
                </div>
              </div>

              <div>
                <button className="bg-black text-white font-semibold px-3 py-2">
                  Edit Inquiry
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Recevied  Proposals Box */}
        <div className="shadow-md shadow-gray-300 p-5 space-y-3">
          {/* REcent Queries and more buttons */}
          <div className="flex justify-end gap-40">
            <h1 className="text-center text-xl font-semibold text-black">
            Received Proposals
            </h1>
            <button className="flex items-center text-gray-500">
              More
              <HiArrowLongRight className="mt-1" />
            </button>
          </div>

          {/* Inquiry Edit Collection */}
          <div className="w-11/12 mx-auto space-y-3">
            {/* 1st content */}
            <div className="flex items-center justify-between">
              {/* images or avtar The Trading Company  */}
              <div className="flex items-center gap-5">
                {/* images or avtar */}
                <div className="w-14 h-14">
                  <img src="./Trading.png" alt="" />
                </div>

                {/* The Trading Company */}
                <div>
                  <h1>The Trading Company</h1>
                  <p className="text-xs">Submitted on : 12th January,2024</p>
                  <p className="text-xs ">Received on : 12th January,2024</p>
                </div>
              </div>

              <div>
                <button className="bg-black text-white font-semibold px-3 py-2">
                  Confirm
                </button>
              </div>
            </div>

            {/* 2st content */}
            <div className="flex items-center justify-between">
              {/* images or avtar The Trading Company  */}
              <div className="flex items-center gap-5">
                {/* images or avtar */}
                <div className="w-14 h-14">
                  <img src="./Trading.png" alt="" />
                </div>

                {/* The Trading Company */}
                <div>
                  <h1>The Trading Company</h1>
                  <p className="text-xs">Submitted on : 12th January,2024</p>
                  <p className="text-xs">Received on : 12th January,2024</p>
                </div>
              </div>

              <div>
                <button className="bg-black text-white font-semibold px-3 py-2">
                  Confirm
                </button>
              </div>
            </div>

            {/* 3st content */}
            <div className="flex items-center justify-between">
              {/* images or avtar The Trading Company  */}
              <div className="flex items-center gap-5">
                {/* images or avtar */}
                <div className="w-14 h-14">
                  <img src="./Trading.png" alt="" />
                </div>

                {/* The Trading Company */}
                <div>
                  <h1>The Trading Company</h1>
                  <p className="text-xs">Submitted on : 12th January,2024</p>
                  <p className="text-xs">Received on : 12th January,2024</p>
                </div>
              </div>

              <div>
                <button className="bg-black text-white font-semibold px-3 py-2">
                  Confirm
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Saved Products, Favourite Sellers, View Details  Below*/}
      <div className="md:w-11/12 mx-auto grid md:grid-cols-2 lg:grid-cols-11 gap-5 mt-10 mb-10">
        {/*Saved Productss */}
        <div className=" md:col-span-4 p-5 space-y-5 shadow-md shadow-gray-300">
          <div className="flex justify-end gap-40">
            <h1 className="text-center text-xl font-semibold text-black">
              Saved Products
            </h1>
            <button className="flex items-center text-gray-500">1/5</button>
          </div>
          {/* Product Box */}
          <div className="flex items-center gap-3">
            <div className="relative h-96 ml-3">
              <img src="./p1.png" className="h-96 lg:h-[26rem] w-80" alt="" />
              <div className="absolute bottom-5 text-white left-7 text-center space-y-3">
                <h1 className="text-2xl font-bold">Jumbo Bags $100</h1>
                <button className="bg-[#1E1E1E] px-5 py-3 text-sm rounded-sm hover:bg-[#505050]">
                  Send Enquiry
                </button>
              </div>
            </div>
            <div className="rounded-full w-20 h-20 mt-3 shadow-md shadow-gray-300 mx-auto flex items-center justify-center text-5xl">
              <MdKeyboardArrowRight />
            </div>
          </div>
        </div>

        {/* Favourite Sellers */}
        <div className="shadow-md shadow-gray-300 md:col-span-4 p-5 space-y-8">
          <div>
            <h1 className="text-center text-xl font-semibold text-black">
              Favourite Sellers
            </h1>
          </div>

          {/* 1st content */}
          <div className="flex items-center justify-between">
            {/* images or avtar The Trading Company  */}
            <div className="flex items-center gap-1">
              {/* images or avtar */}
              <div className="w-14 h-14">
                <img src="./Trading.png" alt="" />
              </div>

              {/* The Trading Company */}
              <div>
                <h1>The Trading Company</h1>
                <p className="text-xs">Plastic Products</p>
              </div>
            </div>

            <div>
              <button className="bg-black text-sm text-white font-semibold px-3 py-2">
                View Products
              </button>
            </div>
          </div>

          {/* 2st content */}
          <div className="flex items-center justify-between">
            {/* images or avtar The Trading Company  */}
            <div className="flex items-center gap-1">
              {/* images or avtar */}
              <div className="w-14 h-14">
                <img src="./Trading.png" alt="" />
              </div>

              {/* The Trading Company */}
              <div>
                <h1>The Trading Company</h1>
                <p className="text-xs">Plastic Products</p>
              </div>
            </div>

            <div>
              <button className="bg-black text-white text-sm font-semibold px-3 py-2">
                View Products
              </button>
            </div>
          </div>

          {/* 3st content */}
          <div className="flex items-center justify-between">
            {/* images or avtar The Trading Company  */}
            <div className="flex items-center gap-1">
              {/* images or avtar */}
              <div className="w-14 h-14">
                <img src="./Trading.png" alt="" />
              </div>

              {/* The Trading Company */}
              <div>
                <h1>The Trading Company</h1>
                <p className="text-xs">Plastic Products</p>
              </div>
            </div>

            <div>
              <button className="bg-black text-white text-sm font-semibold px-3 py-2">
                View Products
              </button>
            </div>
          </div>

          {/* 4st content */}
          <div className="flex items-center justify-between">
            {/* images or avtar The Trading Company  */}
            <div className="flex items-center gap-1">
              {/* images or avtar */}
              <div className="w-14 h-14">
                <img src="./Trading.png" alt="" />
              </div>

              {/* The Trading Company */}
              <div>
                <h1>The Trading Company</h1>
                <p className="text-xs">Plastic Products</p>
              </div>
            </div>

            <div>
              <button className="bg-black text-white text-sm font-semibold px-3 py-2">
                View Products
              </button>
            </div>
          </div>

          {/* 5st content */}
          <div className="flex items-center justify-between">
            {/* images or avtar The Trading Company  */}
            <div className="flex items-center gap-1">
              {/* images or avtar */}
              <div className="w-14 h-14">
                <img src="./Trading.png" alt="" />
              </div>

              {/* The Trading Company */}
              <div>
                <h1>The Trading Company</h1>
                <p className="text-xs">Plastic Products</p>
              </div>
            </div>

            <div>
              <button className="bg-black text-white text-sm font-semibold px-3 py-2">
                View Products
              </button>
            </div>
          </div>
        </div>

        {/* View Details Box */}
        <div className="md:col-span-3 flex flex-col gap-3">
          {/* Profile */}
          <div className="shadow-md shadow-gray-300 h-44 bg-white flex flex-col items-center justify-center gap-5 relative">
            <div>
              <img src="./man.png" className="w-16 h-16 rounded-full" alt="" />
            </div>
            <div className="text-center">
              <h1 className="font-semibold">Preet Sharma</h1>
              <p>Joined on 18th December, 2022</p>
            </div>

            <button className="absolute text-gray-500 right-5 top-5">
              View Details
            </button>
          </div>

          {/* New Enquiry */}
          <div className="shadow-md shadow-gray-300 bg-white p-3 space-y-2">
            <div>
              <h1 className="text-center text-xl font-semibold text-black">
                New Enquiry
              </h1>
            </div>

            <form action="" className="space-y-3">
              <div className="flex flex-col text-sm">
                <label htmlFor="cname">Company Name</label>
                <input
                  type="text"
                  className="border-b-2 border-gray-300 h-5 focus:outline-none"
                  required
                />
              </div>

              <div className="flex flex-col text-sm">
                <label htmlFor="cname">Email ID</label>
                <input
                  type="email"
                  className="border-b-2 border-gray-300 h-5 focus:outline-none"
                  required
                />
              </div>

              <div className="flex justify-between gap-3">
                <div className="flex flex-col text-sm w-1/2">
                  <label htmlFor="cname">Your Name</label>
                  <input
                    type="text"
                    className="border-b-2 border-gray-300 h-5 focus:outline-none"
                    required
                  />
                </div>

                <div className="flex flex-col text-sm w-1/2 ">
                  <label htmlFor="cname">Product</label>
                  <input
                    type="text"
                    className="border-b-2 border-gray-300 h-5 focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div className="flex flex-col text-sm">
                <label htmlFor="cname">Type your Message</label>
                <input
                  type="text"
                  className="border-b-2 border-gray-300 h-5 focus:outline-none"
                  required
                />
              </div>

              <center><button className="bg-black text-white px-3 py-1 hover:bg-[#464545]">Send</button></center>



            </form>
          </div>


         <Link to="/product" className="w-3/5 mx-auto">
          <button className="border-2 text-gray-400 text-base border-gray-400  w-full  py-2">Go to Product Page</button>
         </Link> 
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
