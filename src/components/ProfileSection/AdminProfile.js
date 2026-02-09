import React from "react";
import { IoHomeOutline } from "react-icons/io5";
import { FaArrowLeft } from "react-icons/fa";
import { Link } from "react-router-dom";

const Profile = () => {
  return (
    <>
      <div className="w-full min-h-screen flex flex-col bg-gray-100">
        <div className="bg-green-700 text-white p-4 flex items-center justify-between">
          <Link to={"/Dashbord"}>
            <span className="text-xl cursor-pointer">
              <FaArrowLeft />
            </span>
          </Link>

          <h1 className="text-lg font-semibold">Profile</h1>

          <Link to={"/Dashbord"}>
            <span className="text-xl cursor-pointer">
              <IoHomeOutline />
            </span>
          </Link>
        </div>

        <div className="p-6 flex flex-col items-center text-center">
          <img
            src="https://via.placeholder.com/100"
            alt="Owner"
            className="w-24 h-24 rounded-full object-cover border-2 border-green-600"
          />

          <h2 className="text-xl font-semibold mt-3">Rugvedh</h2>
          <p className="text-sm text-gray-500">Owner & Mechanic</p>
          <p className="text-sm text-gray-600 mt-1">
            5+ Years Experience in Car Service & Repair
          </p>
        </div>

        <div className="max-w-4xl mx-auto w-full p-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-xl shadow-sm border">
              <h2 className="text-lg font-semibold mb-3">Contact Details</h2>
              <p className="text-sm text-gray-700">
                <strong>Phone:</strong> +91 123456789
              </p>
              <p className="text-sm text-gray-700">
                <strong>Email:</strong>
              </p>
              <p className="text-sm text-gray-700">
                <strong>Address:</strong>
              </p>
            </div>

            <div className="bg-white p-4 rounded-xl shadow-sm border">
              <h2 className="text-lg font-semibold mb-3">Garage Details</h2>
              <p className="text-sm text-gray-700">
                <strong>Garage Name:</strong> Car Garage
              </p>
              <p className="text-sm text-gray-700">
                <strong>Specialization:</strong> Engine Repair, Car Wash,
                Detailing
              </p>
              <p className="text-sm text-gray-700">
                <strong>Experience:</strong> 5+ Years
              </p>
            </div>
          </div>

          <div className="mt-6 bg-white p-4 rounded-xl shadow-sm border">
            <h2 className="text-lg font-semibold mb-3">Services Offered</h2>
            <ul className="list-disc pl-6 text-sm text-gray-700 space-y-1">
              <li>General Car Repair</li>
              <li>Oil Change & Maintenance</li>
              <li>Full Car Wash</li>
              <li>Interior & Exterior Detailing</li>
              <li>Brake & Suspension Service</li>
            </ul>
          </div>

          <div className="mt-6 bg-white p-4 rounded-xl shadow-sm border">
            <h2 className="text-lg font-semibold mb-2">Working Hours</h2>
            <p className="text-sm text-gray-700">
              Monday – Saturday: 10:00 AM – 8:00 PM
            </p>
            <p className="text-sm text-gray-700">Sunday: Closed</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Profile;
