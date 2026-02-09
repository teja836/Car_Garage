import { React, useState } from "react";
import { MdOutlineEmail } from "react-icons/md";
import { TbLockPassword } from "react-icons/tb";
import { Link, useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../utils";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [erors, setErrors] = useState({});
  const navigate = useNavigate();

  const loginAdminApi = async () => {
    await fetch(`${API_BASE_URL}/admin/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username: email,
        password: password,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          localStorage.setItem("authToken", data.token);
          navigate("/Dashbord");
        } else {
          alert(data.message);
        }
      });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let newErrors = {};

    if (!email) {
      newErrors.email = "email Required";
    }
    if (!password) {
      newErrors.password = "password Required";
    }

    setErrors(newErrors);

    if (Object.keys(erors).length === 0) {
      loginAdminApi();
    }
  };

  return (
    <>
      <div className="flex items-center justify-center min-h-screen w-full bg-gray-50 ">
        <div className="w-full md:w-auto flex flex-col items-center justify-center">
          <form
            className="md:w-96 w-80 flex flex-col items-center justify-center bg-white p-8 rounded-2xl shadow-lg"
            onSubmit={handleSubmit}
          >
            <h2 className="text-4xl text-gray-900 font-medium">Login</h2>
            <p class="text-sm text-gray-500/90 mt-3">
              Welcome back! Please Login to continue
            </p>
            <div className="flex items-center gap-4 w-full my-5">
              <div className="w-full h-px bg-gray-300/90"></div>
              <p className="text-nowrap text-sm text-gray-500/90">
                or sign in with email
              </p>
              <div className="w-full h-px bg-gray-300/90"></div>
            </div>

            <div className="flex items-center w-full bg-transparent border border-gray-300/60 h-12 rounded-full overflow-hidden pl-6 gap-2">
              <MdOutlineEmail />
              <input
                type="email"
                placeholder="Email id"
                className="bg-transparent text-gray-500/80 placeholder-gray-500/80 outline-none text-sm w-full h-full"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              {erors.email && (
                <p className="text-red-600 text-sm">{erors.email}</p>
              )}
            </div>
            <div className="flex items-center mt-6 w-full bg-transparent border border-gray-300/60 h-12 rounded-full overflow-hidden pl-6 gap-2">
              <TbLockPassword />
              <input
                type="password"
                placeholder="Password"
                className="bg-transparent text-gray-500/80 placeholder-gray-500/80 outline-none text-sm w-full h-full"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              {erors.password && (
                <p className="text-red-600 text-sm">{erors.password}</p>
              )}
            </div>
            <div className="w-full flex items-center justify-between mt-8 text-gray-500/80">
              <div className="flex items-center gap-2">
                <input className="h-5" type="checkbox" id="checkbox" />
                <label className="text-sm" for="checkbox">
                  Remember me
                </label>
              </div>
              <a className="text-sm underline">Forgot password?</a>
            </div>
            <button
              type="submit"
              className="mt-8 w-full h-11 rounded-full text-white bg-indigo-500 hover:opacity-90 transition-opacity"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Login;
