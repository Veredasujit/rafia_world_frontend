import React from "react";
import Navigation from "/B2B/Raffia World/B2bRaffiaWorld/src/Home/Navigation/Navigation";
import Footer from "/B2B/Raffia World/B2bRaffiaWorld/src/Footer/Footer";

const Register = () => {
  return (
    <>
      <Navigation />

      <div className="min-h-screen px-4 py-10">
        <div className="w-full max-w-3xl mx-auto space-y-12 text-center">
          
          {/* Title */}
          <h1 className="text-2xl sm:text-3xl font-semibold">
            Registration
          </h1>

          {/* Form */}
          <div className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Company Name"
              className="h-12 sm:h-14 px-4 shadow-sm shadow-gray-500 rounded-sm outline-none"
            />
            <input
              type="text"
              placeholder="Nature of Company"
              className="h-12 sm:h-14 px-4 shadow-sm shadow-gray-500 rounded-sm outline-none"
            />
            <input
              type="text"
              placeholder="Address"
              className="h-12 sm:h-14 px-4 shadow-sm shadow-gray-500 rounded-sm outline-none"
            />

            {/* Pincode / City / State */}
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                placeholder="Pincode"
                className="h-12 sm:h-14 px-4 w-full shadow-sm shadow-gray-500 rounded-sm outline-none"
              />
              <input
                type="text"
                placeholder="City"
                className="h-12 sm:h-14 px-4 w-full shadow-sm shadow-gray-500 rounded-sm outline-none"
              />
              <input
                type="text"
                placeholder="State"
                className="h-12 sm:h-14 px-4 w-full shadow-sm shadow-gray-500 rounded-sm outline-none"
              />
            </div>

            {/* Email with Verify */}
            <div className="relative">
              <input
                type="email"
                placeholder="Email"
                className="h-12 sm:h-14 px-4 w-full shadow-sm shadow-gray-500 rounded-sm outline-none pr-24"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 font-semibold text-sm sm:text-base px-3 py-1 hover:underline">
                Verify
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-center">
            <button className="w-full sm:w-1/3 h-12 sm:h-14 bg-black text-white text-lg hover:bg-gray-800 transition">
              Register
            </button>
          </div>

        </div>
      </div>

      <Footer />
    </>
  );
};

export default Register;
