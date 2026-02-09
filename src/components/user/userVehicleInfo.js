import React, { useState } from "react";
import Billdata from "../Bills/BillData";
const VehicleBillStatus = () => {
  const [mobile, setMobile] = useState("");
  const [carNumber, setCarNumber] = useState("");
  const [showStatus, setShowStatus] = useState(false);

  const handleCheckStatus = () => {
    if (mobile && carNumber) {
      setShowStatus(true);
    } else {
      alert("Please enter both Mobile Number and Car Number");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-6">
        
        {/* Heading */}
        <h1 className="text-2xl font-bold text-gray-800 text-center mb-6">
          Check Your Info
        </h1>

        {/* Inputs */}
        <div className="space-y-4">
          <input
            type="tel"
            placeholder="Enter Mobile Number"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 
                       focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="text"
            placeholder="Enter Car Number (TS09AB1234)"
            value={carNumber}
            onChange={(e) => setCarNumber(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 
                       uppercase focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Button */}
        <button
          onClick={handleCheckStatus}
          className="w-full mt-6 bg-blue-600 text-white font-semibold 
                     py-3 rounded-lg hover:bg-blue-700 
                     transition-all duration-300 shadow-md"
        >
          Enter to View Status
        </button>

        {/* Status Card */}
        {showStatus && (
         <Billdata/>
        )}

      </div>
    </div>
  );
};

export default VehicleBillStatus;
