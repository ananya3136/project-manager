import React, { useRef, useState } from "react";
import API from "../api";

export default function Login() {
  const emailRef = useRef();
  const passwordRef = useRef();

  const [msg, setMsg] = useState("");
  const [showPopup, setShowPopup] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    const loginData = {
      email: emailRef.current.value,
      password: passwordRef.current.value,
    };

    try {
      const res = await API.post("/api/v1/login", loginData);

      setMsg("Login successful");
      setShowPopup(true);

      // OPTIONAL: store user data
      localStorage.setItem("user", JSON.stringify(res.data.user));
      localStorage.setItem("token", res.data.token);
      window.location.href = "/dashboard";


    } catch (error) {
      setMsg(error.response?.data?.message || "Invalid credentials");
      setShowPopup(true);
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-800">
      <div className="w-[420px] bg-gray-300 p-6 rounded-lg shadow-lg">

        <h2 className="text-3xl text-center mb-6">Login</h2>

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <input
            ref={emailRef}
            type="email"
            placeholder="Email"
            className="p-3 rounded bg-white text-black"
            required
          />

          <input
            ref={passwordRef}
            type="password"
            placeholder="Password"
            className="p-3 rounded bg-white text-black"
            required
          />

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white py-3 rounded"
          >
            Login
          </button>
        </form>

        {showPopup && (
          <div className="fixed inset-0 flex items-center justify-center bg-black/50">
            <div className="bg-white p-6 rounded text-center">
              <p className="mb-4">{msg}</p>
              <button
                onClick={() => setShowPopup(false)}
                className="px-4 py-2 bg-blue-600 text-white rounded"
              >
                Close
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
