import { Link } from "react-router-dom";
const Signup = () => {

  const handleSubmit = () => {
    console.log("submited");
  }
  return (
    <form onSubmit={handleSubmit}>
      <div className="w-3/5 mx-auto  m-10 p-2 space-y-20 text-center">
        <h1 className="text-3xl font-semibold text-center">Sign Up</h1>

        <div className="flex flex-col gap-3 w-1/2 mx-auto">
          <input
            type="text"
            placeholder="First Name"
            className="h-14 p-5 shadow-sm shadow-gray-400 rounded-sm"
            required
          />
          <input
            type="text"
            placeholder="Last Name"
            className="h-14 p-5 shadow-sm shadow-gray-400 rounded-sm"
            required
          />
          <input
            type="email"
            placeholder="Email"
            className="h-14 p-5 shadow-sm shadow-gray-400 rounded-sm"
            required
          />
          <input
            type="text"
            placeholder="Contact Number"
            className="h-14 p-5 shadow-sm shadow-gray-400 rounded-sm"
            required
          />
          <input
            type="password"
            placeholder="Password"
            className="h-14 p-5  shadow-sm shadow-gray-400 rounded-sm"
            required
          />
          <div className="mt-1 font-semibold flex justify-between">
            <span>Sign in as :</span>

            <div className="flex items-center">
              <input
                type="radio"
                id="buyer"
                name="userType"
                value="buyer"
                className="w-10 h-5"
                required
              />
              <label htmlFor="buyer">Buyer</label>
            </div>

            <div className="flex items-center">
              <input
                type="radio"
                id="seller"
                name="userType"
                value="seller"
                className="w-10 h-5"
                required
              />
              <label htmlFor="seller">Seller</label>
            </div>

            <div className="flex items-center">
              <input
                type="radio"
                id="both"
                name="userType"
                value="both"
                className="w-10 h-5"
                required
              />
              <label htmlFor="both">Both</label>
            </div>
          </div>
          <p className="mt-5 text-sm">
            Already have an account ?{" "}
            <span className="font-bold cursor-pointer">
              <Link to="/login">Login</Link>
            </span>
          </p>
        </div>

        <div className="flex  justify-center gap-20">
          <button className="ring-1 ring-black w-1/5 h-12 text-lg p-2">
            Cancel
          </button>
          <button className="bg-black text-white w-1/5 h-12 text-lg p-2" >
            Sign Up
          </button>
        </div>
      </div>
    </form>
  );
};

export default Signup;
