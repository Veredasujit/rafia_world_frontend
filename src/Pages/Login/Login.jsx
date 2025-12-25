import { Link } from "react-router-dom";

const Login = () => {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-lg space-y-10 text-center">
        
        {/* Title */}
        <h1 className="text-2xl sm:text-3xl font-semibold">
          Login
        </h1>

        {/* Inputs */}
        <div className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Mobile Number / Email"
            className="h-12 sm:h-14 px-4 shadow-sm shadow-gray-400 rounded-sm outline-none"
            required
          />
          <input
            type="password"
            placeholder="Password"
            className="h-12 sm:h-14 px-4 shadow-sm shadow-gray-400 rounded-sm outline-none"
            required
          />

          <p className="text-sm font-semibold text-right cursor-pointer">
            Forgot Password?
          </p>

          <p className="text-sm mt-3">
            New to Raffia World?{" "}
            <Link to="/signup" className="font-bold hover:underline">
              Create New Account
            </Link>
          </p>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
          <button className="w-full sm:w-1/2 h-12 text-lg ring-1 ring-black hover:bg-gray-100 transition">
            Cancel
          </button>
          <button className="w-full sm:w-1/2 h-12 text-lg bg-black text-white hover:bg-gray-800 transition">
            Login
          </button>
        </div>

      </div>
    </div>
  );
};

export default Login;
