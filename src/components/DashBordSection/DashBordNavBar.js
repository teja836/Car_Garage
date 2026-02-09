import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { IoMenuSharp } from "react-icons/io5";
import { FaBell } from "react-icons/fa";
import { HiX } from "react-icons/hi";
import { FaSearch } from "react-icons/fa";
import { IoMdMic } from "react-icons/io";
import { BsThreeDotsVertical } from "react-icons/bs";
import { API_BASE_URL } from "../utils";

const DashBordNavBar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [activeTab, setActiveTab] = useState("AllVehicles");
  // adding

  const [customerName, setCustomerName] = useState("");
  const [vechileBrand, setVechileBrand] = useState("");
  const [vechileNumber, setVechileNumber] = useState("");
  const [customerNumber, setCustomerNumber] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [selectedService, setSelectedService] = useState("");
  const [otherService, setOtherService] = useState("");
  const [advancePay, setAdvancePay] = useState("");
  const [vehicleRecived, setVechileRecived] = useState("Customer");
  const [vehicleCollected, setVechileCollected] = useState("Owner");
  const [workProgress, setWorkProgress] = useState("Started");

  const [erors, setErrors] = useState({});

  const addVehicleDetails = async () => {
    await fetch(`${API_BASE_URL}/vechile/addvechile`, {
      method: "POST",
      headers: {
        AuthToken: localStorage.getItem("authToken"),
      },
      body: JSON.stringify({
        vehicle_number: vechileNumber,
        vehicle_brand: vechileBrand,
        customer_name: customerName,
        customer_number: customerNumber,
        customer_email: customerEmail,
        vehicle_recived_by: vehicleRecived,
        vehicle_collected_by: vehicleCollected,
        work_status: workProgress,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          alert(data.message);
        } else {
          alert(data.message);
        }
      });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let newErrors = {};

    if (!customerName) {
      newErrors.customerName = "Name is Required";
    }
    if (!vechileBrand) {
      newErrors.vechileBrand = "vechile Name is Required";
    }
    if (!vechileNumber) {
      newErrors.vechileNumber = "vechile Number is Required";
    }
    if (!selectedService) {
      newErrors.selectedService = "Select Service";
    }
    setErrors(newErrors);
    console.log(newErrors);

    if (Object.keys(erors).length === 0) {
      addVehicleDetails();
    }
  };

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

  const vdetails = [
    {
      id: 1,
      name: "Teja",
      carname: "Swift",
      CarNumber: "TS 16 EF 1001",
      status: "Started",
    },
    {
      id: 2,
      name: "Ganesh",
      carname: "Swift",
      CarNumber: "TS 16 EF 1001",
      status: "In Progress",
    },
    {
      id: 3,
      name: "Akshay",
      carname: "Swift",
      CarNumber: "TS 16 EF 1001",
      status: "Completed",
    },
  ];

  const [searchVInfo, setSearchVInfo] = useState("");

  const [vehicledetails, setVehicledetails] = useState(vdetails);
  const [vehicleFilterdetails, setVehicleFilterDetails] = useState(vdetails);

  const filterSearch = () => {
    if (searchVInfo !== "" || searchVInfo) {
      const filteredByName = vehicleFilterdetails.filter((vehicle) =>
        vehicle.name.toLowerCase().includes(searchVInfo.toLocaleLowerCase()),
      );
      setVehicleFilterDetails(filteredByName);
    } else {
      setVehicleFilterDetails(vehicledetails);
    }
  };

  const statusColors = {
    Started: "text-blue-700",
    "In Progress": "text-red-700",
    Completed: "text-green-700",
  };

  const [activeMenu, setActiveMenu] = useState(0);

  const menuClick = (id) => {
    setActiveMenu(id);
  };

  const menuCloseClick = () => {
    setActiveMenu(0);
  };

  const VehiclesMaping = vehicleFilterdetails.map((vehicle) => {
    return (
      <div
        className="p-2 text-center"
        key={vehicle.id}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative bg-white rounded-xl shadow-md hover:shadow-xl transition-transform duration-200 transform hover:-translate-y-1 p-4">
          <div
            className="absolute top-2 right-2 cursor-pointer text-gray-500 hover:text-gray-700"
            onClick={() => menuClick(vehicle.id)}
          >
            <BsThreeDotsVertical size={20} />
          </div>
          {activeMenu === vehicle.id ? (
            <>
              <div className="absolute right-2 top-8 bg-white shadow-lg rounded-lg w-28 py-2 z-20 border">
                <Link
                  to={`/Add/${vehicle.id}`}
                  className="block w-full text-left px-3 py-2 hover:bg-gray-100 text-gray-700 text-sm"
                >
                  Edit
                </Link>
                <Link
                  to={`${vehicle.id}`}
                  className="block w-full text-left px-3 py-2 hover:bg-red-100 text-red-600 text-sm"
                >
                  Delete
                </Link>
              </div>
            </>
          ) : (
            <></>
          )}

          <Link to={`/CarTable?vno=${vehicle.CarNumber}`}>
            <span
              className={`px-3 py-1 mb-2 rounded-full text-xs font-semibold ${
                statusColors[vehicle.status]
              }`}
            >
              {vehicle.status}
            </span>

            <h3 className="text-lg md:text-xl font-semibold mb-1 text-blue-600">
              {vehicle.name}
            </h3>

            {/* Vehicle Info */}
            <p className="text-sm md:text-base text-gray-600">
              {vehicle.carname}
            </p>

            <p className="text-sm md:text-base text-gray-600">
              {vehicle.CarNumber}
            </p>
          </Link>
        </div>
      </div>
    );
  });

  const navigate = useNavigate();

  const handleLogout = () => {
    setShowLogoutModal(false);
    navigate("/"); // redirect to login/home page
  };

  return (
    <>
      {/* ================== PAGE CONTENT (BLUR WHEN MODAL OPEN) ================== */}
      <div className={showLogoutModal ? "blur-sm pointer-events-none" : ""}>
        <nav className="w-full z-50 shadow border-b border-gray-200 shadow-sm bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex h-16 items-center justify-between">
              {/* Hamburger Menu (Mobile) */}
              <button
                onClick={() => setIsMenuOpen(true)}
                className="sm:hidden inline-flex items-center justify-center rounded-md p-2 text-gray-700 hover:bg-gray-300/40"
              >
                <IoMenuSharp size={22} />
              </button>

              {/* Logo */}
              <span className="text-green-600 text-lg font-bold">
                Car Garage
              </span>

              {/* Desktop Menu */}
              <div className="hidden sm:flex items-center space-x-6">
                <Link
                  to="/Profile"
                  className="text-gray-800 text-sm font-medium cursor-pointer hover:text-green-500"
                >
                  Profile
                </Link>

                <Link
                  to={"/Status"}
                  className="text-gray-800 text-sm font-medium cursor-pointer hover:text-green-500"
                >
                  Dashboard
                </Link>
              </div>

              {/* Right Side */}
              <div className="flex items-center space-x-4">
                {/* Logout Button */}
                <button
                  onClick={() => setShowLogoutModal(true)}
                  className="
                    text-green-500 text-sm font-bold cursor-pointer
                    bg-white border border-gray-300 shadow-sm 
                    px-4 py-1.5 rounded-md
                    hover:bg-green-500MOBILE SIDEBAR hover:text-green hover:shadow-md hover:border-green-400
                    transition-all
 
                  "
                >
                  Logout
                </button>

                {/* Bell Icon */}
                <button className="relative font-bold rounded-full p-2 text-gray-700 hover:bg-green-400/40 transition">
                  <FaBell />
                </button>
              </div>
            </div>
          </div>
        </nav>

        {/* ==================  ================== */}
        <aside
          className={`
            fixed top-0 left-0 w-64 h-full bg-gray-900 text-white p-5 
            transition-transform duration-300 sm:hidden z-50
            ${isMenuOpen ? "translate-x-0" : "-translate-x-full"}
          `}
        >
          <button
            onClick={() => setIsMenuOpen(false)}
            className="w-full text-right text-gray-300 text-xl mb-4"
          >
            <HiX />
          </button>

          <h2 className="text-xl font-bold mb-5">Menu</h2>

          <ul className="space-y-3">
            <li className="p-2 hover:bg-gray-700 rounded cursor-pointer">
              Profile
            </li>
            <li className="p-2 hover:bg-gray-700 rounded cursor-pointer">
              Dashboard
            </li>

            <li
              onClick={() => setShowLogoutModal(true)}
              className="p-2 hover:bg-gray-700 rounded cursor-pointer"
            >
              Logout
            </li>
          </ul>
        </aside>

        {/* Input and tabs */}
        <div className="w-full p-4 mt-4 ">
          <form className="relative w-full">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <FaSearch />
            </span>

            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer">
              <IoMdMic />
            </span>

            <input
              type="text"
              placeholder="Search by Number...."
              className="
                    w-full pl-10 pr-10 py-2 
                    rounded-xl border border-gray-300 shadow-sm 
                    focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-blue-500
                    placeholder:text-gray-400
                  "
              onChange={(e) => {
                setSearchVInfo(e.target.value);
              }}
              onKeyUp={() => filterSearch()}
            />
          </form>

          <div className="mt-4">
            <div className="w-full mt-2">
              <div className="relative bg-slate-100 p-2 rounded-xl shadow-sm">
                <div className="flex relative">
                  <div
                    className={`
          absolute top-0 left-0 h-full w-1/2 bg-green-500 rounded-lg shadow-md
          transition-all duration-300 ease-in-out
          ${activeTab === "AddVehicle" ? "translate-x-0" : ""}
          ${activeTab === "AllVehicles" ? "translate-x-full" : ""}
        `}
                  ></div>

                  <button
                    onClick={() => setActiveTab("AddVehicle")}
                    className={`
          flex-1 text-center py-2 text-sm font-semibold relative z-10
          transition-all duration-300
          ${
            activeTab === "AddVehicle"
              ? "text-white font-bold scale-105"
              : "text-slate-500 hover:text-green-500"
          }
        `}
                  >
                    Add Vehicle
                  </button>

                  <button
                    onClick={() => setActiveTab("AllVehicles")}
                    className={`
          flex-1 text-center py-2 text-sm font-semibold relative z-10
          transition-all duration-300
          ${
            activeTab === "AllVehicles"
              ? "text-white font-bold scale-105"
              : "text-slate-500 hover:text-green-500"
          }
        `}
                  >
                    All Vehicles
                  </button>
                </div>
              </div>

              <div className="p-5">
                {activeTab === "AddVehicle" && (
                  <div className="w-full h-screen flex flex-col">
                    <div className="bg-white p-5 flex-1 rounded-t-2xl ">
                      <form className="space-y-5" onSubmit={handleSubmit}>
                        <div className="p-4">
                          <label className="text-gray-700 font-medium">
                            Date
                          </label>
                          <input
                            type="date"
                            defaultValue={today}
                            className="mt-2 w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                          />
                        </div>
                        <div className="mb-4 relative">
                          <label className="absolute left-4 -top-2 bg-white px-2 text-sm font-semibold text-gray-700 tracking-wide"></label>
                          Customer Name
                          <input
                            type="name"
                            placeholder="Enter vehicle number"
                            value={customerName}
                            onChange={(e) => setCustomerName(e.target.value)}
                            className="
                            w-full p-3 mt-2 bg-white 
                            border border-gray-300 rounded-xl 
                            text-gray-900 font-semibold tracking-wide
                            shadow-sm
                            focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-green-600
                            transition-all duration-200 placeholder:text-gray-400
                          "
                          />
                          {erors.customerName && (
                            <p className="text-red-600 text-sm">
                              {erors.customerName}
                            </p>
                          )}
                        </div>

                        <div>
                          <label className="block text-gray-800 font-medium mb-1">
                            Vehicle Brand
                          </label>
                          <input
                            type="text"
                            placeholder="Enter vehicle brand"
                            value={vechileBrand}
                            onChange={(e) => {
                              setVechileBrand(e.target.value);
                            }}
                            className="
                            w-full p-3 border border-gray-300 rounded-lg 
                            focus:outline-none focus:ring-2 focus:ring-green-600 shadow-sm
                          "
                          />
                          {erors.vechileBrand && (
                            <p className="text-red-600 text-sm">
                              {erors.vechileBrand}
                            </p>
                          )}
                        </div>

                        <div>
                          <label className="block text-gray-800 font-medium mb-1">
                            Vehicle Number
                          </label>
                          <input
                            type="text"
                            placeholder="Enter customer name"
                            value={vechileNumber}
                            onChange={(e) => {
                              setVechileNumber(e.target.value);
                            }}
                            className="
                            w-full p-3 border border-gray-300 rounded-lg 
                            focus:outline-none focus:ring-2 focus:ring-green-600 shadow-sm
                          "
                          />
                          {erors.vechileNumber && (
                            <p className="text-red-600 text-sm">
                              {erors.vechileNumber}
                            </p>
                          )}
                        </div>

                        <div>
                          <label className="block text-gray-800 font-medium mb-1">
                            Customer Number
                          </label>
                          <input
                            type="number"
                            placeholder="Enter customer number"
                            value={customerNumber}
                            onChange={(e) => {
                              setCustomerNumber(e.target.value);
                            }}
                            className="
                            w-full p-3 border border-gray-300 rounded-lg 
                            focus:outline-none focus:ring-2 focus:ring-green-600 shadow-sm
                          "
                          />
                        </div>

                        <div>
                          <label className="block text-gray-800 font-medium mb-1">
                            Email
                          </label>
                          <input
                            type="email"
                            placeholder="Enter email"
                            value={customerEmail}
                            onChange={(e) => {
                              setCustomerEmail(e.target.value);
                            }}
                            className="
                            w-full p-3 border border-gray-300 rounded-lg 
                            focus:outline-none focus:ring-2 focus:ring-green-600 shadow-sm
                          "
                          />
                        </div>

                        {/* BUTTON */}

                        <div className="p-1 space-y-8">
                          <h3 className="text-2xl font-bold text-blue-500 tracking-wide">
                            Service Details
                          </h3>
                          <div className="bbackdrop-blur-md rounded-2xl p-0">
                            <h4 className="text-lg font-semibold mb-4 text-green-500">
                              Select Required Services
                            </h4>

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                              <select
                                value={selectedService}
                                onChange={(e) =>
                                  setSelectedService(e.target.value)
                                }
                                className="w-full px-2 py-1 border rounded-xl 
                                        text-gray-700
                                        focus:outline-none focus:ring-2 focus:ring-green-500"
                              >
                                {erors.selectedService && (
                                  <p className="text-red-600 text-sm">
                                    {erors.selectedService}
                                  </p>
                                )}
                                <option value="">Select Service</option>

                                {ServicesTypes.map((service) => (
                                  <option
                                    key={service.id}
                                    value={service.label}
                                  >
                                    {service.label}
                                  </option>
                                ))}
                              </select>
                              <div className="col-span-1">
                                <label className="block text-gray-700 font-semibold mb-2">
                                  Other Service
                                </label>
                                <input
                                  type="text"
                                  value={otherService}
                                  onChange={(e) =>
                                    setOtherService(e.target.value)
                                  }
                                  placeholder="Enter Service Name"
                                  className="w-full p-3 rounded-xl border border-gray-300 shadow focus:ring-2 focus:ring-green-600 focus:outline-none"
                                />
                              </div>
                              <div className="col-span-1">
                                <label className="block text-gray-700 font-semibold mb-2">
                                  Advance Pay
                                </label>
                                <input
                                  type="number"
                                  value={advancePay}
                                  onChange={(e) =>
                                    setAdvancePay(e.target.value)
                                  }
                                  placeholder="Enter advance amount"
                                  className="w-full p-3 rounded-xl border border-gray-300 shadow focus:ring-2 focus:ring-green-600 focus:outline-none"
                                />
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
                                      value="Customer"
                                      checked={vehicleRecived === "Customer"}
                                      onChange={(e) =>
                                        setVechileRecived(e.target.value)
                                      }
                                      className="accent-green-600"
                                    />
                                    <span className="font-medium text-gray-700">
                                      Customer
                                    </span>
                                  </label>

                                  <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                      type="radio"
                                      name="received"
                                      value="other"
                                      onChange={(e) =>
                                        setVechileRecived(e.target.value)
                                      }
                                      checked={vehicleRecived === "Customer"}
                                      className="accent-green-600"
                                    />
                                    <span className="font-medium text-gray-700">
                                      Other
                                    </span>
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
                                      onChange={(e) =>
                                        setVechileCollected(e.target.value)
                                      }
                                      checked={vehicleCollected === "Owner"}
                                      className="accent-green-600"
                                    />
                                    <span className="font-medium text-gray-700">
                                      Owner
                                    </span>
                                  </label>

                                  <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                      type="radio"
                                      name="collected"
                                      className="accent-green-600"
                                      onChange={(e) =>
                                        setVechileCollected(e.target.value)
                                      }
                                      checked={
                                        vehicleCollected === "Sub Mechanic"
                                      }
                                    />
                                    <span className="font-medium text-gray-700">
                                      Sub Mechanic
                                    </span>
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
                                      onChange={(e) =>
                                        setWorkProgress(e.target.value)
                                      }
                                      checked={workProgress === "Started"}
                                      className="accent-blue-600"
                                    />
                                    <span className="font-medium text-gray-700">
                                      Started
                                    </span>
                                  </label>

                                  <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                      type="radio"
                                      name="collected"
                                      onChange={(e) =>
                                        setWorkProgress(e.target.value)
                                      }
                                      checked={workProgress === "In Progress"}
                                      className="accent-red-600"
                                    />
                                    <span className="font-medium text-gray-700">
                                      In Progress
                                    </span>
                                  </label>
                                  <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                      type="radio"
                                      name="collected"
                                      onChange={(e) =>
                                        setWorkProgress(e.target.value)
                                      }
                                      checked={workProgress === "Completed"}
                                      className="accent-green-600"
                                    />
                                    <span className="font-medium text-gray-700">
                                      Completed
                                    </span>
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
                              <div className="flex justify-center pt-4 pb-8">
                                <Link
                                  className="   bg-green-400 hover:bg-green-500
                                          text-white font-roboto font-bold 
                                          px-6 py-3 rounded-xl
                                          shadow-lg hover:shadow-xl
                                          transition-all duration-300
                                          hover:scale-105 active:scale-95"
                                >
                                  Save & Add
                                </Link>
                              </div>
                            </div>
                          </div>
                        </div>
                      </form>
                    </div>
                  </div>
                )}
                {activeTab === "AllVehicles" && (
                  <div className="h-screen w-full p-2" onClick={menuCloseClick}>
                    <div className="max-w-6xl mx-auto mt-2 grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {VehiclesMaping}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================== LOGOUT CONFIRMATION MODAL ================== */}
      {showLogoutModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-lg p-6 w-80 text-center space-y-6">
            <h2 className="text-lg font-semibold text-gray-900">
              Are you sure you want to logout?
            </h2>

            <div className="flex justify-center space-x-4">
              {/* YES BUTTON */}
              <button
                onClick={handleLogout}
                className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg shadow-md transition"
              >
                Yes
              </button>

              {/* NO BUTTON */}
              <button
                onClick={() => setShowLogoutModal(false)}
                className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-5 py-2 rounded-lg shadow-md transition"
              >
                No
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default DashBordNavBar;
