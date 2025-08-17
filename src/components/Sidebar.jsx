// src/components/Sidebar.jsx
import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  HomeIcon,
  CalendarIcon,
  MapIcon,
  UserGroupIcon,
  BriefcaseIcon,
  ClipboardDocumentListIcon,
  DocumentTextIcon,
  Bars3Icon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import vinshikLogo from "../assets/VinshikLogo.png";

const navItems = [
  { name: "Home", icon: HomeIcon, path: "/" },
  { name: "Calendar", icon: CalendarIcon, path: "/calendar" },
  { name: "Map", icon: MapIcon, path: "/map" },
  { name: "Clients", icon: UserGroupIcon, path: "/clients" },
  { name: "Jobs", icon: BriefcaseIcon, path: "/jobs" },
  { name: "Quotes", icon: ClipboardDocumentListIcon, path: "/quotes" },
  { name: "My Services", icon: DocumentTextIcon, path: "/services" },
];

export default function Sidebar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Mobile Toggle */}
      <div className="lg:hidden flex items-center justify-between bg-white shadow px-4 py-3">
        <img src={vinshikLogo} alt="Logo" className="h-10" />
        <button onClick={() => setOpen(!open)} className="text-gray-700">
          {open ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
        </button>
      </div>

      {/* Sidebar */}
      <div
        className={`fixed lg:static top-0 left-0 h-full w-64 bg-white shadow-md flex flex-col z-50 transform transition-transform duration-300 ${
          open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Logo */}
        <div className="p-6 hidden lg:block">
          <img className="h-24 mx-auto" src={vinshikLogo} alt="Vinshik Logo" />
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 space-y-2 mt-6">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center px-4 py-2 rounded-lg font-medium transition ${
                  isActive
                    ? "bg-teal-50 border border-teal-400 text-teal-600"
                    : "text-gray-600 hover:bg-gray-100"
                }`
              }
            >
              <item.icon className="h-5 w-5 mr-3" />
              {item.name}
            </NavLink>
          ))}
        </nav>
      </div>
    </>
  );
}
