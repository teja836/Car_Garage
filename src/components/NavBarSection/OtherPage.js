import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";
import { HiLocationMarker } from "react-icons/hi";
import { MdEmail } from "react-icons/md";
import { FiPhoneCall } from "react-icons/fi";

const OtherPage = () => {
  return (
    <footer className="bg-gray-900 text-gray-100">
      <div className="max-w-6xl mx-auto px-5 py-10 md:py-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-2xl font-bold">
              Car<span className="text-blue-500">Wash</span>
            </h3>
            <p className="mt-3 text-sm text-gray-300 leading-relaxed">
              We provide professional car washing and repair services with
              attention to detail and trusted workmanship. Drive in, relax,
              drive out shining.
            </p>

            <div className="mt-6 flex space-x-4">
              <a href="#" className="hover:text-white text-gray-300">
                <FaFacebookF className="text-xl" />
              </a>
              <a href="#" className="hover:text-white text-gray-300">
                <FaInstagram className="text-xl" />
              </a>
              <a href="#" className="hover:text-white text-gray-300">
                <FaTwitter className="text-xl" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-lg">Quick links</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-white">
                  Home
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Services
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg">Contact</h4>

            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <HiLocationMarker className="w-5 h-5" />
                <div>
                  <span className="block font-medium">Address</span>
                  <span className="block text-gray-300">
                    503224 Beside Satvik kitchen, Armoor, Nizamabad, Telangana
                  </span>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <MdEmail className="w-5 h-5" />
                <div>
                  <span className="block font-medium">Email</span>
                  <a
                    href="mailto:info@carwash.com"
                    className="block text-gray-300 hover:text-white"
                  >
                    info@carwash.com
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <FiPhoneCall className="w-5 h-5" />
                <div>
                  <span className="block font-medium">Phone</span>
                  <a
                    href="tel:+919876543210"
                    className="block text-gray-300 hover:text-white"
                  >
                    +91 98765 43210
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-gray-800 pt-6 text-sm text-gray-400 flex flex-col md:flex-row items-center justify-between gap-4">
          <p>CarWash Pvt. Ltd. All rights reserved.</p>

          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-white">
              Privacy Policy
            </a>
            <span className="hidden md:inline">|</span>
            <a href="#" className="hover:text-white">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default OtherPage;
