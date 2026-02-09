import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import About from "./components/NavBarSection/About";
import Services from "./components/NavBarSection/Services";
import Contact from "./components/NavBarSection/Contact";
import Home from "./components/NavBarSection/Home";
import LoginPage from "./components/LoginSection/Login";
import DashBordNavBar from "./components/DashBordSection/DashBordNavBar";
import Profile from "./components/ProfileSection/AdminProfile";
import CarDetails from "./components/DashBordSection/CarDetails";
import DataTable from "./components/DashBordSection/DataTable";
import AddBill from "./components/DashBordSection/Bill";
import Billdata from "./components/Bills/BillData";
import ServiceStatus from "./components/CustomerInfo/ServiceStatus";
import VehicleBillStatus from "./components/user/userVehicleInfo";
import PrivateRoute from "./components/PrivateRoute";
const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/About"
            element={<About showFooter={true} showNavbar={true} />}
          />
          <Route
            path="/Services"
            element={<Services showFooter={true} showNavbar={true} />}
          />
          <Route path="/Contact" element={<Contact showNavbar={true} />} />
          <Route path="/Login" element={<LoginPage />} />
          <Route
            path="/Dashbord"
            element={
              <PrivateRoute>
                <DashBordNavBar />
              </PrivateRoute>
            }
          />
          <Route
            path="/Profile"
            element={
              <PrivateRoute>
                <Profile />
              </PrivateRoute>
            }
          />
          <Route
            path="/Cardetails"
            element={
              <PrivateRoute>
                <CarDetails />
              </PrivateRoute>
            }
          />
          <Route
            path="/CarTable"
            element={
              <PrivateRoute>
                <DataTable />
              </PrivateRoute>
            }
          />
          <Route
            path="/Bill"
            element={
              <PrivateRoute>
                <AddBill />
              </PrivateRoute>
            }
          />
          <Route
            path="/BillData"
            element={
              <PrivateRoute>
                <Billdata />
              </PrivateRoute>
            }
          />
          <Route
            path="/Status"
            element={
              <PrivateRoute>
                <ServiceStatus />
              </PrivateRoute>
            }
          />
          <Route
            path="/info"
            element={
              <PrivateRoute>
                <VehicleBillStatus />
              </PrivateRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;
