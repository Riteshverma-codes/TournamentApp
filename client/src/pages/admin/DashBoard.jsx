import React, { useState } from "react";
import { Link, Outlet } from "react-router-dom";
import { FaHome, FaUsers, FaChartPie, FaCog, FaSignOutAlt } from "react-icons/fa";
import Headers from "@/components/Headers";

const DashBoard = () => {
  const [active, setActive] = useState("dashboard");

  const menuItems = [
    { name: "Dashboard", icon: <FaHome />, path: "/dashboard" },
    { name: "Users", icon: <FaUsers />, path: "/dashboard/users" },
    { name: "Room", icon: <FaChartPie />, path: "/dashboard/room" },
    { name: "Settings", icon: <FaCog />, path: "/dashboard/settings" },
  ];

  return (
    <>
      <div className="fixed top-0 w-full bg-[#171C26]">
        <div className="ml-0 md:ml-16">
        <Headers />
        </div>
      </div>

      <div className="flex min-h-screen bg-gray-100 mt-18 md:mt-14">
        {/* Sidebar */}
        <div className="md:w-64 w-22">
          <aside className="md:w-64 w-25 bg-[#0E121B] text-gray-300 flex flex-col fixed h-full">
            <div className="p-2 text-[1.2em] md:p-6 md:text-2xl font-bold text-white border-b border-gray-700">
              Admin <br className="md:hidden flex" />Panel
            </div>

            <nav className="flex-1 p-4 space-y-2">
              {menuItems.map((item) => (
                <Link to={`${item.path}`} key={item.name}>
                  <button
                    key={item.name}
                    onClick={() => setActive(item.path)}
                    className={`flex items-center md:w-full px-4 py-3 rounded-lg text-left transition-all duration-200 ${active === item.path
                      ? "bg-blue-600 text-white"
                      : "hover:bg-gray-800 hover:text-white"
                      }`}
                  >
                    <span className="md:text-lg text-3xl mr-3">{item.icon}</span>
                    <span className="text-base hidden md:flex font-medium">{item.name}</span>
                  </button>
                </Link>
              ))}
            </nav>
          </aside>
        </div>
        {/* Page content (Dynamic) */}
        <main className="flex-1 p-4 overflow-y-auto bg-[#0F172A]">
          <Outlet />
        </main>
      </div>
    </>
  );
};

export default DashBoard;
