import { Link } from "react-router-dom";

const Signup = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("submitted");
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="w-full max-w-2xl space-y-10 text-center">
          
          {/* Title */}
          <h1 className="text-2xl sm:text-3xl font-semibold">
            Sign Up
          </h1>

          {/* Form Fields */}
          <div className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="First Name"
              className="h-12 sm:h-14 px-4 shadow-sm shadow-gray-400 rounded-sm outline-none"
              required
            />
            <input
              type="text"
              placeholder="Last Name"
              className="h-12 sm:h-14 px-4 shadow-sm shadow-gray-400 rounded-sm outline-none"
              required
            />
            <input
              type="email"
              placeholder="Email"
              className="h-12 sm:h-14 px-4 shadow-sm shadow-gray-400 rounded-sm outline-none"
              required
            />
            <input
              type="text"
              placeholder="Contact Number"
              className="h-12 sm:h-14 px-4 shadow-sm shadow-gray-400 rounded-sm outline-none"
              required
            />
            <input
              type="password"
              placeholder="Password"
              className="h-12 sm:h-14 px-4 shadow-sm shadow-gray-400 rounded-sm outline-none"
              required
            />

            {/* User Type */}
            <div className="mt-2 font-semibold text-sm sm:text-base">
              <p className="mb-2">Sign in as :</p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="userType" value="buyer" required />
                  Buyer
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="userType" value="seller" required />
                  Seller
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="userType" value="both" required />
                  Both
                </label>
              </div>
            </div>

            {/* Login Link */}
            <p className="text-sm mt-4">
              Already have an account?{" "}
              <Link to="/login" className="font-bold hover:underline">
                Login
              </Link>
            </p>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center">
            <button
              type="button"
              className="w-full sm:w-1/3 h-12 text-lg ring-1 ring-black hover:bg-gray-100 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="w-full sm:w-1/3 h-12 text-lg bg-black text-white hover:bg-gray-800 transition"
            >
              Sign Up
            </button>
          </div>

        </div>
      </div>
    </form>
  );
};

export default Signup;
