import React from "react";
import Navbar from "../NavBarSection/Header";
import OtherPage from "./OtherPage";
import { MdLocalCarWash } from "react-icons/md";
const GarageServices = [
  {
    id: 1,
    title: "Car Wash",
    discription:
      "We provide professional car washing and detailing services to keep your vehicle clean, shiny, and protected. With quality products and skilled staff, we ensure your car always looks its best—inside and out.",
      icon : <MdLocalCarWash/>
  },
  {
    id: 2,
    title: "Anti Rust Cleaning",
    discription:
      "Anti-rust cleaning in a car wash context refers to specialized services and protective treatments designed to prevent corrosion, particularly on the vulnerable underbody and hidden metal areas of a vehicle ",
  },
  {
    id: 3,
    title: "Interiar",
    discription:
      "Interior cleaning in a car wash typically involves more than a quick wipe-down, aiming for a clean, hygienic, and fresh-smelling environment. Full interior detailing goes further, including deep cleaning and restoration of all surfaces. ",
  },
  {
    id: 4,
    title: "Head Light Cleaning",
    discription:
      "Regular car washes typically only provide a basic surface clean using soap and water, which removes superficial dirt and grime from headlights For the common and more significant issues of haziness, yellowing, and oxidation ",
  },
  {
    id: 5,
    title: "Car repair",
    discription:
      "Car repair involves diagnosing and fixing problems in a vehicle that have occurred due to malfunction, wear and tear, or collision, to ensure it runs safely and efficiently. This differs from routine car maintenance, which is a proactive measure (like oil changes and fluid checks)",
  },
  {
    id: 6,
    title: "Engine repair",
    discription:
      "Car engine repair is a critical aspect of vehicle maintenance, ranging from minor fixes like replacing spark plugs to major procedures like a complete engine rebuild or replacement. Timely and proper repairs are essential for your vehicle's performance, safety, and longevity. ",
  },
];

const ServicesMaping = GarageServices.map((service, index) => {
  return (
    <div className="p-2" key={index}>
  <div className="bg-white rounded-2xl border border-gray-200 shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 p-6 h-full flex flex-col min-h-[200px]">

    <div className="text-green-600 text-3xl mb-4">
      {service.icon}
    </div>
    <h3 className="text-xl font-semibold mb-2 text-gray-800">
      {service.title}
    </h3>
    <p className="text-gray-600 text-sm md:text-base flex-1 leading-relaxed">
      {service.discription}
    </p>

  </div>
</div>

  );
});

const Services = ({ showFooter, showNavbar }) => {
  return (
    <>
      <div>
        {showNavbar ? <Navbar /> : null}
        <div className="pt-20 pb-12 px-4 md:px-8">
          <h1 className="text-black font-bold text-2xl md:text-3xl text-center mb-6">
            Our Services
          </h1>
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {ServicesMaping}
            </div>
          </div>
        </div>
      </div>
      {showFooter ? <OtherPage /> : null}
    </>
  );
};

export default Services;
