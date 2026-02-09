import {React,useState} from "react";
import { MdExplore } from "react-icons/md";
import { IoHomeOutline } from "react-icons/io5";
import { FaArrowLeft } from "react-icons/fa";
import { Link } from "react-router-dom";


const DataTable = () => {
  const vehicleTable = [
    {
      id: 1,
      customer_name: "Akshay",
      vehicle_Brand: "Swift",
      vehicle_Number: "TS 16 EF 1001",
      customer_Number: "123456789",
      issue: "General Service",
      Advance_pay: "500",
      Recived_from: "customer",
      collected_by: "owner",
      Work_in: "Completed",
      Estimated_date : "12-01-2024"
    },
  ];
  const [vehicleTableData, setVehicleData] = useState(vehicleTable)
  return (
    <>
      <div className="w-full min-h-screen flex flex-col">
        <div className="bg-green-500 text-white p-4 flex items-center justify-between shadow-md">
          <Link to={"/Dashbord"}>
            <span className="text-2xl cursor-pointer hover:text-gray-300 transition">
              <FaArrowLeft />
            </span>
          </Link>

          <h1 className="text-lg md:text-xl font-semibold tracking-wide">
            Garage
          </h1>

          <Link to={"/Dashbord"}>
            <span className="text-2xl cursor-pointer hover:text-gray-300 transition">
              <IoHomeOutline />
            </span>
          </Link>
        </div>

        <div className="p-4 space-y-6">
          {vehicleTableData.map((Data, index) => (
            <div
              key={index}
              className=" rounded-2xl p-6 transition"
            >
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-gray-700 tracking-wide">
                  Vehicle Details
                </h2>

                <Link to={"/Add"}
                  
                  className="bg-green-500 hover:bg-green-500
                      text-white font-roboto font-bold 
                      px-6 py-2 rounded-xl
                      shadow-lg hover:shadow-xl
                      transition-all duration-300
                      hover:scale-105 active:scale-95"
                >
                  Edit
                </Link>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-3 text-sm font-semibold text-gray-600">
                  <p className="bg-gray-100 p-3 rounded-lg">Customer Name</p>
                  <p className="bg-gray-100 p-3 rounded-lg">Vehicle Brand</p>
                  <p className="bg-gray-100 p-3 rounded-lg">Vehicle Number</p>
                  <p className="bg-gray-100 p-3 rounded-lg">Contact Number</p>
                  <p className="bg-gray-100 p-3 rounded-lg">Repair</p>
                  <p className="bg-gray-100 p-3 rounded-lg">Advance Pay</p>
                  <p className="bg-gray-100 p-3 rounded-lg">Received From</p>
                  <p className="bg-gray-100 p-3 rounded-lg">Collected By</p>
                  <p className="bg-gray-100 p-3 rounded-lg">Status</p>
                  <p className="bg-gray-100 p-3 rounded-lg">Estimated Date</p>
                </div>

                <div className="space-y-3 text-sm text-gray-700 font-medium">
                  <p className="bg-green-50 p-3 rounded-lg shadow-sm">
                    {Data.customer_name}
                  </p>
                  <p className="bg-green-50 p-3 rounded-lg shadow-sm">
                    {Data.vehicle_Brand}
                  </p>
                  <p className="bg-green-50 p-3 rounded-lg shadow-sm">
                    {Data.vehicle_Number}
                  </p>
                  <p className="bg-green-50 p-3 rounded-lg shadow-sm">
                    {Data.customer_Number}
                  </p>
                  <p className="bg-green-50 p-3 rounded-lg shadow-sm">
                    {Data.issue}
                  </p>
                  <p className="bg-green-50 p-3 rounded-lg shadow-sm">
                    {Data.Advance_pay}
                  </p>
                  <p className="bg-green-50 p-3 rounded-lg shadow-sm">
                    {Data.Recived_from}
                  </p>
                  <p className="bg-green-50 p-3 rounded-lg shadow-sm">
                    {Data.collected_by}
                  </p>
                  <p className="bg-green-50 p-3 rounded-lg shadow-sm">
                    {Data.Work_in}
                  </p>
                  <p className="bg-green-50 p-3 rounded-lg shadow-sm">
                    {Data.Estimated_date}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex justify-end gap-3">
                <Link
                  to={"/Bill"}
                  className="   bg-blue-600 hover:bg-green-500
              text-white font-roboto font-bold 
              px-6 py-3 rounded-xl
              shadow-lg hover:shadow-xl
              transition-all duration-300
              hover:scale-105 active:scale-95"
                >
                  Create Bill
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default DataTable;
