import React from "react";
import { IoHomeOutline } from "react-icons/io5";
import { FaArrowLeft } from "react-icons/fa";
import { Link } from "react-router-dom";
import Data from "./DataMaping";

const CarDetails = () => {
  const today = new Date().toISOString().split("T")[0];

  return (
    <>
      <div className="w-full h-screen flex flex-col">
        <div className="bg-green-500 text-white p-4 flex items-center justify-between shadow-md">
          <Link to={"/Dashbord"}>
            <span className="text-2xl cursor-pointer hover:text-gray-200 transition">
              <FaArrowLeft />
            </span>
          </Link>

          <h1 className="text-lg md:text-xl font-bold tracking-wide">Garage</h1>

          <Link to={"/Dashbord"}>
            <span className="text-2xl cursor-pointer hover:text-gray-200 transition">
              <IoHomeOutline />
            </span>
          </Link>
        </div>
        <div>
          <h1 className="text-center font-semibold">
            Please select your Services
          </h1>
        </div>
        <div className="p-4">
          <label className="text-gray-700 font-medium">Date</label>
          <input
            type="date"
            defaultValue={today}
            className="mt-2 w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
          />
        </div>
        

        <Data />
      </div>
    </>
  );
};

export default CarDetails;
