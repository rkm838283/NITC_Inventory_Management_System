import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "null");

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  if (!user) return null;

  return (
    <nav className="bg-white shadow">
      <div className="max-w-full mx-auto px-4 py-3 flex flex-nowrap justify-between items-center">
        {/* LEFT SIDE - NAVIGATION */}
        <div className="flex flex-nowrap items-center gap-5 whitespace-nowrap">
          <Link to="/dashboard" className="font-bold text-lg whitespace-nowrap">
            NITC Inventory
          </Link>

          <Link
            to="/equipment"
            className="text-sm text-gray-600 whitespace-nowrap"
          >
            Catalog
          </Link>

          {user.role !== "user" && (
            <Link to="/add" className="text-sm text-gray-600 whitespace-nowrap">
              Add Equipment
            </Link>
          )}

          {(user.role === "lab-incharge" || user.role === "admin") && (
            <Link
              to="/complaints"
              className="text-sm text-gray-600 whitespace-nowrap"
            >
              Complaints
            </Link>
          )}

          {user.role === "user" && (
            <Link
              to="/complaints"
              className="text-sm text-gray-600 whitespace-nowrap"
            >
              My Complaints
            </Link>
          )}

          {user.role === "admin" && (
            <>
              <Link
                to="/approvals"
                className="text-sm text-gray-600 whitespace-nowrap"
              >
                Approvals
              </Link>

              <Link
                to="/users"
                className="text-sm text-gray-600 whitespace-nowrap"
              >
                Users
              </Link>
            </>
          )}
        </div>

        {/* RIGHT SIDE - USER */}
        <div className="flex flex-nowrap items-center gap-4 whitespace-nowrap">
          <div className="text-sm whitespace-nowrap">
            {user.name || user.email}
          </div>

          <button
            onClick={logout}
            className="px-3 py-1 bg-red-500 text-white rounded whitespace-nowrap"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
