import React, { useState } from "react";
import { Link } from "react-router-dom";
import { HiMenu, HiX } from "react-icons/hi";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 bg-white border-b border-gray-200 shadow-sm text-gray-800">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-green-500 text-xl font-bold">CarGarage</h1>
            </div>

            <div className="hidden md:flex space-x-6">
              <Link to={"/"} className="text-sm font-medium hover:text-green-400">
                Home
              </Link>
              <Link
                to={"/About"}
                className="text-sm font-medium hover:text-green-400"
              >
                About
              </Link>
              <Link
                to={"/Services"}
                className="text-sm font-medium hover:text-green-400"
              >
                Services
              </Link>
              <Link
                to={"/Contact"}
                className="text-sm font-medium hover:text-green-400"
              >
                Contact
              </Link>
              <Link
                to={"/Dashbord"}
                className="text-sm font-medium hover:text-green-400"
              >
                DashBord
              </Link>
            </div>

            <div className="hidden md:flex items-center space-x-3">
             
              <Link
                to={"/Login"}
                className="bg-green-500 text-white text-sm font-medium px-4 py-2 rounded-full hover:bg-green-600 transition"
              >
                Login
              </Link>
              <Link
                to={"/info"}
                className="bg-green-500 text-white text-sm font-medium px-4 py-2 rounded-full hover:bg-green-600 transition"
              >
                View vehicle status
              </Link>
            </div>

            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-gray-200 focus:outline-none"
              >
                {isOpen ? <HiX size={28} /> : <HiMenu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden bg-black text-white px-6 py-4 space-y-4">
            <Link to={"/"} className="block text-sm hover:text-green-400">
              Home
            </Link>
            <Link to={"/About"} className="block text-sm hover:text-green-400">
              About
            </Link>
            <Link to={"/Services"} className="block text-sm hover:text-green-400">
              Services
            </Link>
            <Link to={"/Contact"} className="block text-sm hover:text-green-400">
              Contact
            </Link>
            <hr className="border-gray-700" />
            <Link
              to={"/SignIn"}
              className="block bg-white text-black text-center py-2 rounded-full font-medium hover:bg-gray-200 transition"
            >
              Sign In
            </Link>
            <Link
              to={"/Login"}
              className="block bg-green-500 text-white text-center py-2 rounded-full font-medium hover:bg-green-600 transition"
            >
              Login
            </Link>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;
