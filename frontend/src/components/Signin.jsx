import React, { useRef, useState } from "react";
import API from "../api";

export default function Signin() {
  const fullname = useRef();
  const email = useRef();
  const password = useRef();
  const roleRef = useRef();

  const [msg, setMsg] = useState("");
  const [showPopup, setShowPopup] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = {
      username: fullname.current.value,
      email: email.current.value,
      password: password.current.value,
      role: roleRef.current.value,
    };

    try {
      const res = await API.post("/api/v1/sign-in", formData);
      setMsg(res.data.message || "Signup successful");
      setShowPopup(true);

      // clear fields
      fullname.current.value = "";
      email.current.value = "";
      password.current.value = "";
    } catch (error) {
      setMsg(error.response?.data?.message || "Server error");
      setShowPopup(true);
    }
  };

  return (
    <div className="flex justify-center items-center h-screen w-screen bg-gray-800">
      <div className="w-[450px] rounded-lg shadow-lg bg-gradient-to-b from-orange-400 to-gray-300 p-6">

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <h2 className="text-white text-4xl text-center mb-4">Sign Up</h2>

          <input
            ref={fullname}
            placeholder="Full Name"
            className="w-full p-3 rounded bg-white text-black outline-none"
            required
          />

          <input
            ref={email}
            type="email"
            placeholder="Email"
            className="w-full p-3 rounded bg-white text-black outline-none"
            required
          />

          <input
            ref={password}
            type="password"
            placeholder="Password"
            className="w-full p-3 rounded bg-white text-black outline-none"
            required
          />

          <select
            ref={roleRef}
            className="w-full p-3 rounded bg-white text-black"
          >
            <option value="team member">Team Member</option>
            <option value="admin">Admin</option>
            <option value="manager">Manager</option>
          </select>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded transition"
          >
            Sign Up
          </button>
        </form>

        {showPopup && (
          <div className="fixed inset-0 flex items-center justify-center bg-black/50">
            <div className="bg-white p-6 rounded shadow-lg text-center">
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
