import { Link } from "react-router-dom";
import logo from "../../../public/logo.svg";
import person from "../../../public/person.svg";
import { FiLogIn } from "react-icons/fi";
import { useEffect, useRef, useState } from "react";

const Navigation = () => {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  // Close on outside click
  useEffect(() => {
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);
  return (
    <>
      {/* ================= DESKTOP NAV ================= */}
      <div className="hidden md:block">
        <div className="container w-11/12 mx-auto mt-6 h-20 shadow-md flex items-center justify-between px-10 rounded-md">
          
          {/* Search */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search"
              className="h-10 w-48 pl-10 border rounded-md"
            />
            <i className="ri-search-line absolute left-3 top-2.5 text-xl"></i>
          </div>

          {/* Logo */}
          <Link to="/">
            <img src={logo} alt="logo" className="h-15" />
          </Link>

        <div className="flex gap-2">

          {/* Profile */}
          <div className="relative" ref={menuRef}>
            {/* Profile Image */}
            <img
              src={person}
              alt="profile"
              onClick={() => setOpen(!open)}
              className="h-8 w-8  cursor-pointer"
            />

            {/* Dropdown */}
            {open && (
              <div className="absolute right-0 mt-3 w-40 bg-white shadow-lg rounded-md overflow-hidden z-50">
                <Link
                  to="/profile"
                  onClick={() => setOpen(false)}
                  className="block px-4 py-2 text-sm hover:bg-gray-100"
                >
                  Profile
                </Link>

                <Link
                  to="/dashboard"
                  onClick={() => setOpen(false)}
                  className="block px-4 py-2 text-sm hover:bg-gray-100"
                >
                  Dashboard
                </Link>
              </div>
            )}
          </div>
          <Link
              to="/login"
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition"
            >
              <FiLogIn className="text-lg" />
              <span>Login</span>
            </Link>
        </div>

        </div>
      </div>

      {/* ================= MOBILE NAV ================= */}
      <div className="block md:hidden">
        <div className="w-full h-14 shadow-md flex items-center justify-between px-4">
          
          

          {/* Logo */}
          <Link to="/">
            <img src={logo} alt="logo" className="h-10" />
          </Link>

          {/* Profile */}
          {/* <Link to="/profile">
            <img src={person} alt="profile" className="h-8 w-8" />
          </Link> */}
          <Link to="/login">Login</Link>
        </div>
      </div>
    </>
  );
};

export default Navigation;
