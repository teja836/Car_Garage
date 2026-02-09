import React from "react";
import Navbar from "../NavBarSection/Header";
import About from "./About";
import Services from "./Services";
import Contact from "./Contact";
import DashBordNavBar from "../DashBordSection/DashBordNavBar";
const Home = () => {
  return (
    <>
      <Navbar />
      <div
  className="min-h-screen h-screen flex items-center justify-center bg-fixed bg-cover bg-center bg-no-repeat p-4 pt-24"
  style={{ backgroundImage: "url('/porshe.jpeg')" }}
>
  <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>

  <div className="relative bg-transparent rounded-xl max-w-4xl mx-auto px-4 md:px-8 lg:px-12 py-10">
    <h1 className="text-3xl md:text-5xl text-white text-center font-extrabold leading-snug drop-shadow-lg">
      Sri Sai <span className="text-blue-400">Car Wash</span> &{" "}
      <span className="text-green-400">Repair</span>
    </h1>

    <p className="italic text-white/95 text-center mt-4 text-sm md:text-base lg:text-lg leading-relaxed drop-shadow">
      Welcome to Car Garage! Your car is an essential part of your daily life,
      and it deserves the best care. Whether it needs a quick, rejuvenating wash
      to restore that brand-new shine or expert repair to run smoothly and
      safely, our dedicated team is here to help. We combine meticulous
      detailing with trusted repair services to ensure your vehicle not only
      looks its best but performs reliably on the road. Bring your car to us and
      experience true professional care and peace of mind.
    </p>

    <p className="text-center mt-8">
      <span className="text-white font-semibold text-lg md:text-2xl drop-shadow">
        Owner
      </span>
      <span className="text-white/70 text-lg"> — </span>
      <span className="text-green-400 text-lg md:text-xl font-medium drop-shadow">
        Rugvedh
      </span>
    </p>
  </div>
</div>

      <About showNavbar={false} showFooter={false} />
      <Services showNavbar={false} showFooter={false} />
      <Contact showNavbar={false} showFooter={false} />
    </>
  );
};

export default Home;
