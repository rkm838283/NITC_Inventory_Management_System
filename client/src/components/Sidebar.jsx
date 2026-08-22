import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import {
  Home,
  Box,
  AlertTriangle,
  Users,
  UserPlus,
  CheckCircle,
  User,
  LogOut,
  Menu,
} from "lucide-react";

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "null");

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  if (!user) return null;

  return (
    <aside className="sidebar">
      {/* LOGO */}
      <div className="sidebar-logo">NITC</div>

      {/* MENU ICON */}
      <div className="sidebar-menu">
        <Menu size={24} />
      </div>

      {/* NAVIGATION */}
      <nav className="nav-links">
        {/* Dashboard */}
        <Link
          to="/dashboard"
          className={`nav-link ${
            location.pathname.includes("dashboard") ? "active" : ""
          }`}
        >
          <Home size={20} />
          <span>Dashboard</span>
        </Link>

        {/* Equipment */}
        <Link
          to="/equipment"
          className={`nav-link ${
            location.pathname.includes("equipment") ? "active" : ""
          }`}
        >
          <Box size={20} />
          <span>Equipment</span>
        </Link>

        {/* Add Equipment */}
        {user.role !== "user" && (
          <Link
            to="/add"
            className={`nav-link ${
              location.pathname.includes("add") ? "active" : ""
            }`}
          >
            <UserPlus size={20} />
            <span>Add Equipment</span>
          </Link>
        )}

        {/* Complaints */}
        <Link
          to="/complaints"
          className={`nav-link ${
            location.pathname.includes("complaints") ? "active" : ""
          }`}
        >
          <AlertTriangle size={20} />

          <span>{user.role === "user" ? "My Complaints" : "Complaints"}</span>
        </Link>

        {/* Review Approvals */}
        {user.role === "admin" && (
          <Link
            to="/approvals"
            className={`nav-link ${
              location.pathname.includes("approvals") ? "active" : ""
            }`}
          >
            <CheckCircle size={20} />
            <span>Review Approvals</span>
          </Link>
        )}

        {/* Manage Users */}
        {user.role === "admin" && (
          <Link
            to="/users"
            className={`nav-link ${
              location.pathname.includes("users") ? "active" : ""
            }`}
          >
            <Users size={20} />
            <span>Manage Users</span>
          </Link>
        )}

        {/* My Profile */}
        <Link
          to="/profile"
          className={`nav-link ${
            location.pathname.includes("profile") ? "active" : ""
          }`}
        >
          <User size={20} />
          <span>My Profile</span>
        </Link>
      </nav>

      {/* LOGOUT */}
      <button className="logout" onClick={logout}>
        <LogOut size={20} />
        <span>Logout</span>
      </button>
    </aside>
  );
}
