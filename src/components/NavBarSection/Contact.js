import { React, useState } from "react";
import Navbar from "../NavBarSection/Header";
import OtherPage from "./OtherPage";

const Contact = ({ showNavbar }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    let newErrors = {};

    if (!name) {
      newErrors.name = "Name is required";
    }

    if (!email) {
      newErrors.email = "email is required";
    }

    if (!message) {
      newErrors.message = "message is required";
    }

    setErrors(newErrors);
  };
  return (
    <>
      {showNavbar ? <Navbar /> : null}
      <div className="pt-20 pb-12 bg-gray-50 font-sans">
        <section className="py-8 px-4 md:px-6">
          <div className="max-w-3xl mx-auto bg-white shadow-xl border border-gray-200 rounded-2xl p-6 md:p-10">
            <div className="flex items-center justify-center gap-3 mb-4">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
                Contact Us
              </h2>
            </div>

            <p className="text-center text-gray-600 mb-8">
              Have questions or need help? Fill out the form and we’ll get back
              to you soon.
            </p>

            <form className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <label className="text-gray-700 font-medium flex items-center gap-2">
                  Your Name
                </label>
                <input
                  type="text"
                  value={name}
                  className="w-full mt-2 p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
                  placeholder="Enter your name"
                  onChange={(e) => setName(e.target.value)}
                />
                {errors.name && (
                  <p className="text-red-600 text-sm">{errors.name}</p>
                )}
              </div>

              <div>
                <label className="text-gray-700 font-medium flex items-center gap-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  className="w-full mt-2 p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
                  placeholder="Enter your email"
                  onChange={(e) => setEmail(e.target.value)}
                />
                {errors.email && (
                  <p className="text-red-600 text-sm">{errors.email}</p>
                )}
              </div>

              <div>
                <label className="text-gray-700 font-medium flex items-center gap-2">
                  Message
                </label>
                <textarea
                  className="w-full mt-2 p-3 border border-gray-300 rounded-xl h-32 focus:outline-none focus:ring-2 focus:ring-green-500"
                  placeholder="Write your message..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                ></textarea>
                {errors.message && (
                  <p className="text-red-600 text-sm">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                className="w-full bg-green-600 text-white py-3 rounded-xl text-lg font-medium hover:bg-green-700 transition-all duration-200 shadow-md hover:shadow-lg"
              >
                Submit
              </button>
            </form>
          </div>
        </section>
      </div>

      <OtherPage />
    </>
  );
};

export default Contact;
