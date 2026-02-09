import React from "react";
import { FaFileInvoice, FaWhatsapp } from "react-icons/fa";

const Billdata = () => {
  return (
    <div className="w-full min-h-screen bg-gray-100 p-4 flex justify-center">
      <div className="w-full max-w-3xl bg-white shadow-xl rounded-xl p-6 space-y-6">
        <h1 className="text-2xl font-bold text-center text-gray-900 tracking-wide">
          Payment Summary
        </h1>

        <div className="text-center space-y-1">
          <h2 className="text-xl font-semibold text-gray-800">Garage</h2>
          <p className="text-gray-600 text-sm">
            Armoor, Nizamabad, Telangana, 123456789
          </p>
        </div>

        <hr className="border-gray-300" />

        <div className="bg-gray-50 p-4 rounded-lg shadow space-y-3 border">
          <h3 className="text-lg font-semibold text-gray-800">Job Details</h3>

          <div className="flex justify-between text-gray-700">
            <span>Vehicle Given Date</span>
            <span className="font-semibold">01-01-2025</span>
          </div>

          <div className="flex justify-between text-gray-700">
            <span>Delivery Date</span>
            <span className="font-semibold">12-01-2026</span>
          </div>

          <div className="flex justify-between text-gray-700">
            <span>Today's Date</span>
            <span className="font-semibold">05-12-2025</span>
          </div>

          <div className="flex justify-between text-gray-700">
            <span>Status</span>
            <span className="font-semibold text-green-600">Completed</span>
          </div>

          <div className="flex justify-between text-gray-700">
            <span>Work Done By</span>
            <span className="font-semibold">Akshay (123456789)</span>
          </div>
        </div>

        <hr className="border-gray-300" />

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <h3 className="font-semibold text-gray-700">Customer Details</h3>

            <p className="bg-gray-50 p-2 rounded-lg shadow text-gray-800">
              Name: Akshay
            </p>

            <p className="bg-gray-50 p-2 rounded-lg shadow text-gray-800">
              Phone: 9876543210
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold text-gray-700">Vehicle Information</h3>

            <p className="bg-gray-50 p-2 rounded-lg shadow text-gray-800">
              Vehicle: Swift
            </p>

            <p className="bg-gray-50 p-2 rounded-lg shadow text-gray-800">
              Number: TS-16-EB-1010
            </p>
          </div>
        </div>

        <hr className="border-gray-300" />

        <h3 className="font-semibold text-lg text-gray-800">Spare Parts</h3>

        <div className="border rounded-lg shadow-sm overflow-hidden">
          <div className="grid grid-cols-4 bg-gray-100 p-3 font-semibold text-gray-700 text-sm">
            <div>Name</div>
            <div>Qty</div>
            <div>Rate (INR)</div>
            <div>Total (INR)</div>
          </div>

          <div className="grid grid-cols-4 p-3 border-t text-gray-700 text-sm">
            <div>Engine Scanning</div>
            <div>1</div>
            <div>500</div>
            <div>500</div>
          </div>

          <div className="grid grid-cols-4 p-3 border-t text-gray-700 text-sm">
            <div>Wiring</div>
            <div>1</div>
            <div>150</div>
            <div>150</div>
          </div>
        </div>

        <div className="bg-green-50 p-4 rounded-lg shadow border border-green-200 space-y-3">
          <div className="flex justify-between font-semibold text-gray-700">
            <span>Total Spare Parts</span>
            <span>₹650</span>
          </div>

          <div className="flex justify-between font-semibold text-gray-700">
            <span>Labour Charges</span>
            <span>₹400</span>
          </div>

          <div className="flex justify-between font-semibold text-gray-700">
            <span>Advance Paid</span>
            <span className="text-green-700 font-bold">₹500</span>
          </div>

          <hr className="border-gray-300" />

          <div className="flex justify-between text-lg font-bold text-gray-900">
            <span>Estimated Cost</span>
            <span>₹1050</span>
          </div>
        </div>

        <div className="space-y-3">
          <button className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold shadow-md hover:shadow-lg transition flex items-center justify-center gap-2">
            <FaWhatsapp className="text-xl" />
            Send Message
          </button>

          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold shadow-md hover:shadow-lg transition flex items-center justify-center gap-2">
            <FaFileInvoice className="text-xl" />
            Send Invoice / Download PDF
          </button>
        </div>
      </div>
    </div>
  );
};

export default Billdata;
