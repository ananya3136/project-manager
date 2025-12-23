import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Dash() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (!storedUser) {
      // Not logged in
      navigate("/login");
    } else {
      setUser(JSON.parse(storedUser));
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/login");
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <div className="max-w-4xl mx-auto bg-gray-800 p-6 rounded-lg shadow-lg">

        <h1 className="text-3xl mb-4">
          Welcome, <span className="text-blue-400">{user.username}</span>
        </h1>

        <p className="mb-4">
          Role: <span className="font-semibold">{user.role}</span>
        </p>

        <button
          onClick={handleLogout}
          className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded"
        >
          Logout
        </button>

      </div>
    </div>
  );
}
