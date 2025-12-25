import logo from "../../../public/logo.svg";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* Main Footer */}
        <div className="flex flex-col md:flex-row md:justify-between gap-10">

          {/* Logo */}
          <div className="md:w-1/3 flex justify-center md:justify-start">
            <img src={logo} alt="Logo" className="w-32 md:w-40" />
          </div>

          {/* Footer Links */}
          <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-8">

            {/* Links */}
            <div className="flex flex-col space-y-3">
              <Link className="hover:text-gray-400 transition">About us</Link>
              <Link className="hover:text-gray-400 transition">Help</Link>
              <Link className="hover:text-gray-400 transition">Support</Link>
              <Link className="hover:text-gray-400 transition">Contact Us</Link>
            </div>

            {/* Contact & Social */}
            <div className="flex flex-col space-y-4">
              <div className="flex flex-wrap gap-2">
                <span>Email us:</span>
                <span className="text-gray-400">abc@gmail.com</span>
              </div>

              <div className="flex items-center gap-3">
                <span>Follow us:</span>

                <Link className="hover:text-gray-400 transition">
                  <i className="ri-instagram-line text-xl"></i>
                </Link>

                <Link className="hover:text-gray-400 transition">
                  <i className="ri-facebook-box-line text-xl"></i>
                </Link>
              </div>
            </div>

          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-400">
          © {new Date().getFullYear()} Your Company. All rights reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;
