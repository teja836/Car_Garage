import React from "react";
import Navbar from "../NavBarSection/Header";
import OtherPage from "./OtherPage";

const About = ({ showFooter, showNavbar }) => {
  return (
    <>
      {showNavbar ? <Navbar /> : null}
     <div className="pt-20 pb-12 px-4 md:px-6 font-sans bg-gray-50">
  <h1 className="text-4xl font-extrabold text-center mb-10 text-gray-800 tracking-wide">
    About Us
  </h1>

  <div className="flex items-center justify-center">
    <div className="bg-white shadow-2xl border border-gray-200 rounded-3xl overflow-hidden w-full max-w-4xl flex flex-col lg:flex-row-reverse">

      <img
        src="/w3images/team1.jpg"
        alt="Team Member"
        className="w-full lg:w-1/2 h-64 lg:h-auto object-cover"
      />

      <div className="p-8 flex flex-col justify-center text-center lg:text-left w-full lg:w-1/2">
        <h2 className="text-3xl font-semibold text-gray-900">Rugvedh</h2>
        <p className="text-green-700 font-medium mt-1 text-lg">Owner</p>

        <p className="text-gray-600 mt-4 leading-relaxed">
          Well professional worker and owner with excellent experience in managing and delivering quality services.
        </p>

        <p className="mt-3 text-gray-700 font-medium">
          rugvedh@18gmail.com
        </p>

        <button className="mt-6 bg-green-600 text-white py-2.5 px-6 rounded-xl text-lg font-medium hover:bg-green-700 transition-all duration-200 shadow-md hover:shadow-lg">
          Contact
        </button>
      </div>
    </div>
  </div>
</div>

      {showFooter ? <OtherPage /> : null}
    </>
  );
};

export default About;
