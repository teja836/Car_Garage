import React, { useState } from "react";
import { FaCheckCircle } from "react-icons/fa";
import { Link } from "react-router-dom";
const ServiceStatus = () => {

 

  const services = [
    {
      id: 1,
      customer: "Akshay",
      carNumber: "TS-16-EB-1010",
      Amount: "500",
      status: "Completed",
    },
    {
      id: 2,
      customer: "Teja",
      carNumber: "TS-09-AB-5555",
      Amount: "500",
      status: "Completed",
    },
    {
      id: 3,
      customer: "Mahesh",
      carNumber: "TS-15-CF-2020",
      Amount: "500",
      status: "Completed",
    },
  ];

  const [search, setSearch] = useState("")

  const filteredUsers = services.filter((item) => 
    item.customer.toLowerCase().includes(search.toLocaleLowerCase())
  );

  return (
  <div className="w-full max-w-3xl mx-auto p-4 space-y-5">
    <h2 className="text-2xl font-bold text-gray-900">
      Services Status
    </h2>

    <div className="w-full">
      <input
        type="text"
        placeholder="Search services..."
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>

    {filteredUsers.length > 0 ? (
      <div className="space-y-4">
        {filteredUsers.map((item, index) => (
          <Link
            to="/BillData"
            key={index}
            className="block"
          >
            <div className="bg-white p-4 rounded-xl shadow-md border border-gray-200 flex justify-between items-center hover:shadow-lg transition">
              <div>
                <h3 className="text-lg font-semibold text-gray-800">
                  {item.customer}
                </h3>
                <p className="text-gray-600 text-sm">
                  {item.carNumber}
                </p>
                <p className="text-gray-600 text-sm">
                  {item.Amount}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <FaCheckCircle className="text-green-600 text-2xl" />
                <span className="text-green-600 font-semibold">
                  Completed
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    ) : (
      <p className="text-center text-gray-500">
        No services found
      </p>
    )}
  </div>
);
}
export default ServiceStatus;
