import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../ui/sidebar";
import Navbar from "../ui/Navbar";

const Layout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ====================== FIXED NAVBAR ====================== */}
      <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      {/* ====================== MAIN LAYOUT ====================== */}
      <div className="flex pt-16 md:pt-20 h-screen overflow-hidden">
        {/* LEFT SIDEBAR */}
        <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

        {/* MAIN CONTENT AREA */}
        <div className="flex-1 overflow-y-auto p-4 md:p-2 lg:p-3 bg-gray-100">
          <Outlet />
        </div>
        
      </div>
    </div>
  );
};

export default Layout;