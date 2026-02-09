import React from "react";
import { AiOutlineCloseCircle, AiOutlinePlusCircle } from "react-icons/ai";
import { MdMiscellaneousServices } from "react-icons/md";
import { RxCross2 } from "react-icons/rx";
import { Link } from "react-router-dom";
const QuotationPage = () => {
  const [modalType, setModalType] = React.useState(null);

  return (
    <div className="w-full mx-auto bg-white min-h-screen p-4 antialiased">

      {/* MAIN CONTENT WITH BLUR */}
      <main className={`space-y-8 py-4 ${modalType ? "blur-sm" : ""}`}>
        <h2 className="text-center text-2xl font-bold text-green-500 tracking-wide">
          Create Bill
        </h2>

        <div className="bg-gray-50 p-5 rounded-xl shadow-md border">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <MdMiscellaneousServices className="w-6 h-6 text-green-700 mr-2" />
              <span className="font-semibold text-gray-800 text-lg tracking-wide">
                Services Made
              </span>
            </div>

            <button 
              onClick={() => setModalType("service")}
              className="hover:scale-110 transition"
            >
              <AiOutlinePlusCircle className="w-7 h-7 text-green-600" />
            </button>
          </div>

          <div className="grid grid-cols-4 text-sm font-semibold text-gray-600 border-b pb-3">
            <div>Name</div>
            <div></div>
            <div className="text-right">Price</div>
            <div className="text-center">Remove</div>
          </div>

          <div className="grid grid-cols-4 items-center py-3 border-b">
            <div>General Washing</div>
            <div></div>
            <div className="text-right font-medium">₹300</div>
            <button className="text-red-500 hover:text-red-600 flex justify-center">
              <RxCross2 size={20} />
            </button>
          </div>

          <div className="grid grid-cols-4 items-center py-3">
            <div>Brake Checkup</div>
            <div></div>
            <div className="text-right font-medium">₹150</div>
            <button className="text-red-500 hover:text-red-600 flex justify-center">
              <RxCross2 size={20} />
            </button>
          </div>
        </div>

        {/* ================= SPARE PARTS ================ */}
        <div className="bg-gray-50 p-5 rounded-xl shadow-md border">
          <div className="flex items-center justify-between mb-4">
            <span className="font-semibold text-gray-800 text-lg tracking-wide">
              Spare Parts
            </span>

            <button 
              onClick={() => setModalType("spare")}
              className="hover:scale-110 transition"
            >
              <AiOutlinePlusCircle className="w-7 h-7 text-green-600" />
            </button>
          </div>

          <div className="grid grid-cols-4 text-sm font-semibold text-gray-600 border-b pb-3">
            <div>Name</div>
            <div>Qty</div>
            <div className="text-right">Price</div>
            <div className="text-center">Remove</div>
          </div>

          <div className="grid grid-cols-4 items-center py-3 border-b">
            <div>Oil Filter</div>
            <div>1</div>
            <div className="text-right font-medium">₹350</div>
            <button className="text-red-500 hover:text-red-600 flex justify-center">
              <RxCross2 size={20} />
            </button>
          </div>

          <div className="grid grid-cols-4 items-center py-3">
            <div>Coolant</div>
            <div>1</div>
            <div className="text-right font-medium">₹150</div>
            <button className="text-red-500 hover:text-red-600 flex justify-center">
              <RxCross2 size={20} />
            </button>
          </div>
        </div>

        {/* ================= LABOUR CHARGES ================ */}
        <div className="bg-gray-50 p-5 rounded-xl shadow-md border">
          <div className="flex items-center justify-between mb-4">
            <span className="font-semibold text-gray-800 text-lg tracking-wide">
              Labour Charges
            </span>

            <button 
              onClick={() => setModalType("labour")}
              className="hover:scale-110 transition"
            >
              <AiOutlinePlusCircle className="w-7 h-7 text-green-600" />
            </button>
          </div>

          <div className="grid grid-cols-3 text-sm font-semibold text-gray-600 border-b pb-3">
            <div>Description</div>
            <div className="text-right">Cost</div>
            <div className="text-center">Remove</div>
          </div>

          <div className="grid grid-cols-3 items-center py-3">
            <div>General Labour</div>
            <div className="text-right font-medium">₹200</div>
            <button className="text-red-500 hover:text-red-600 flex justify-center">
              <RxCross2 size={20} />
            </button>
          </div>
        </div>

        {/* ================= TOTAL ================ */}
        <div className="bg-green-100 p-5 rounded-xl shadow-md border border-green-200 
                flex flex-col gap-3">
  <div className="flex justify-between">
    <span className="font-bold text-lg text-gray-800">
       Estimated Total Cost
    </span>
    <span className="font-bold text-lg text-green-700">₹1000</span>
  </div>

  <div className="flex justify-between">
    <span className="font-bold text-lg text-gray-800">
       Advance Paid
    </span>
    <span className="font-bold text-lg text-red-700">-₹500</span>
  </div>
  
  <div className="flex justify-between">
    <span className="font-bold text-lg text-gray-800">
       Total Amount
    </span>
    <span className="font-bold text-lg text-green-700">₹500</span>
  </div>
</div>


       <Link
  to={"/BillData"}
  className="
    w-[200px] block text-center
    bg-green-600 hover:bg-green-700 
    text-white py-3 rounded-xl font-semibold 
    shadow-md hover:shadow-lg 
    transition-transform duration-300 hover:scale-105
  "
>
  Save & Confirm
</Link>

      </main>

      {/* ================= UNIVERSAL MODAL (UPDATED) ================= */}
      {modalType && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white w-11/12 max-w-md p-6 rounded-xl shadow-xl space-y-5 relative">

            <button
              onClick={() => setModalType(null)}
              className="absolute right-3 top-3 text-red-600 hover:text-red-800"
            >
              <AiOutlineCloseCircle size={28} />
            </button>

            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              {modalType === "service" && "Add Service"}
              {modalType === "spare" && "Add Spare Part"}
              {modalType === "labour" && "Add Labour Charge"}
            </h2>

            <div className="space-y-4">

              {/* NAME FIELD */}
              <input
                type="text"
                placeholder={
                  modalType === "labour"
                    ? "Enter Labour Work"
                    : "Enter Name"
                }
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-600 outline-none"
              />

              {/* QUANTITY ONLY FOR SPARE PARTS */}
              {modalType === "spare" && (
                <input
                  type="number"
                  placeholder="Enter Quantity"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-600 outline-none"
                />
              )}

              {/* PRICE / COST */}
              <input
                type="number"
                placeholder={
                  modalType === "labour"
                    ? "Enter Cost"
                    : "Enter Price"
                }
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-600 outline-none"
              />
            </div>

            <button
              className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold shadow-md transition"
            >
              Save
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default QuotationPage;
