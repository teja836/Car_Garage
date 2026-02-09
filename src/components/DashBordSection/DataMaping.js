import React from "react";
import { Link } from "react-router-dom";
const Data = () => {
  const ServicesTypes = [
    { id: 1, label: "Clutch And Break Work", inputType: "checkbox" },
    { id: 2, label: "Electric Work", inputType: "checkbox" },
    { id: 3, label: "Engine Work", inputType: "checkbox" },
    { id: 4, label: "General Service", inputType: "checkbox" },
    { id: 5, label: "Air Condition Service", inputType: "checkbox" },
    { id: 6, label: "Tire Alignment Work", inputType: "checkbox" },
    { id: 7, label: "Tinkering Service", inputType: "checkbox" },
    { id: 8, label: "Battery Jump Start", inputType: "checkbox" },
    { id: 9, label: "Accessories Fitment", inputType: "checkbox" },
    { id: 10, label: "Water Wash & Detailing Services", inputType: "checkbox" },
    { id: 11, label: "Body Works", inputType: "checkbox" },
    { id: 12, label: "Painting", inputType: "checkbox" },
  ];

  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="p-6 space-y-8">
      <h3 className="text-2xl font-bold text-blue-500 tracking-wide">
        Service Details
      </h3>
      <div className="bg-white/70 backdrop-blur-md shadow-xl rounded-2xl p-6 border border-green-500">
        <h4 className="text-lg font-semibold mb-4 text-green-500">
          Select Required Services
        </h4>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {ServicesTypes.map((Service) => {
            const inputId = `service-${Service.id}`;

            return (
              <div
                key={Service.id}
                className="flex items-center justify-between bg-white rounded-xl border border-gray-200 py-4 px-5 shadow-sm 
                hover:shadow-lg hover:border-green-500 transition-all hover:-translate-y-1"
              >
                <label htmlFor={inputId} className="text-gray-700 font-medium">
                  {Service.label}
                </label>
                <input
                  type="checkbox"
                  id={inputId}
                  className="h-5 w-5 accent-green-600 cursor-pointer"
                />
              </div>
              
            );
          })}
          <div className="col-span-1">
          <label className="block text-gray-700 font-semibold mb-2">
            Other Service
          </label>
          <input
            type="text"
            placeholder="Enter Service Name"
            className="w-full p-3 rounded-xl border border-gray-300 shadow focus:ring-2 focus:ring-green-600 focus:outline-none"
          />
        </div>
        </div>
      </div>

      <div className="bg-white/70 backdrop-blur-md shadow-xl rounded-2xl p-6 border border-green-500 grid grid-cols-1 lg:grid-cols-2 gap-6">
        

        <div className="col-span-1">
          <label className="block text-gray-700 font-semibold mb-2">
            Advance Pay
          </label>
          <input
            type="number"
            placeholder="Enter advance amount"
            className="w-full p-3 rounded-xl border border-gray-300 shadow focus:ring-2 focus:ring-green-600 focus:outline-none"
          />
        </div>

        <div className="col-span-1">
          <label className="block text-gray-700 font-semibold mb-2">
            Fuel Indicator
          </label>
          <select className="w-full p-3 rounded-xl border border-gray-300 shadow focus:ring-2 focus:ring-green-600 focus:outline-none">
            <option>Select Fuel Level</option>
            <option>Full</option>
            <option>3/4</option>
            <option>1/2</option>
            <option>1/4</option>
            <option>Empty</option>
          </select>
        </div>

        <div className="col-span-1">
          <label className="block text-gray-700 font-semibold mb-3">
            Vehicle Received From
          </label>

          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="received"
                className="accent-green-600"
              />
              <span className="font-medium text-gray-700">Customer</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="received"
                className="accent-green-600"
              />
              <span className="font-medium text-gray-700">Other</span>
            </label>
          </div>
        </div>

        <div className="col-span-1">
          <label className="block text-gray-700 font-semibold mb-3">
            Vehicle Collected By
          </label>

          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="collected"
                className="accent-green-600"
              />
              <span className="font-medium text-gray-700">Owner</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="collected"
                className="accent-green-600"
              />
              <span className="font-medium text-gray-700">Sub Mechanic</span>
            </label>
          </div>
        </div>
          <div className="col-span-1">
          <label className="block text-gray-700 font-semibold mb-3">
            Work In
          </label>

          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="collected"
                className="accent-blue-600"
              />
              <span className="font-medium text-gray-700">Started</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="collected"
                className="accent-red-600"
              />
              <span className="font-medium text-gray-700">In Progress</span>
            </label>
             <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="collected"
                className="accent-green-600"
              />
              <span className="font-medium text-gray-700">Completed</span>
            </label>
          </div>
        </div>

        <div className="col-span-1">
          <label className="block text-gray-700 font-semibold mb-2">
            Estimated Delivery Date
          </label>
          <input
            type="date"
            defaultValue={today}
            className="w-full p-3 rounded-xl border border-gray-300 shadow focus:ring-2 focus:ring-green-600 focus:outline-none"
          />
        </div>
      </div>
      <div className="flex justify-center pt-4 pb-8">
        <Link to={"/CarTable"} className="   bg-green-400 hover:bg-green-500
              text-white font-roboto font-bold 
              px-6 py-3 rounded-xl
              shadow-lg hover:shadow-xl
              transition-all duration-300
              hover:scale-105 active:scale-95">
          Save & Add
        </Link>
      </div>
    </div>
  );
};

export default Data;
