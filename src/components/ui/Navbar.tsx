import { Bookmark, ChevronDown, Globe, ListX, Store, ListPlus } from "lucide-react";
import logo from "../../assets/images/logo.png";
import { NavbarProps } from "../../types";
import { Link } from "react-router-dom";
import profileImg from "../../assets/images/profile.png";
import { useOutsideClick } from "../../hooks/useOutsideClick";
import { useState } from "react";

const Navbar: React.FC<NavbarProps> = ({ sidebarOpen, setSidebarOpen }) => {
  const [branchDropdown, setBranchDropdown] = useState(false);
  const [languageDropdown, setLanguageDropdown] = useState(false);
  const [profileDropdown, setProfileDropdown] = useState(false);

  const branchRef = useOutsideClick(() => setBranchDropdown(false));
  const languageRef = useOutsideClick(() => setLanguageDropdown(false));
  const profileRef = useOutsideClick(() => setProfileDropdown(false));

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      {/* Top Row: Logo & Main Actions */}
      <div className="flex items-center justify-between px-4 py-2 md:px-6 md:py-3">
        {/* Left: Logo */}
        <div className="flex-shrink-0">
          <Link to="/dashboard">
            <img src={logo} alt="Logo" className="p-auto h-10 md:h-10 w-auto" />
          </Link>
        </div>

        {/* Right: Desktop Dropdowns + Profile */}
        <div className="flex items-center gap-2 md:gap-2">
          {/* Branch Dropdown - Desktop Only */}
          <div className="relative hidden md:block" ref={branchRef}>
            <button
              onClick={() => setBranchDropdown(!branchDropdown)}
              className="flex items-center gap-2 px-0 md:px-2 lg:px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors focus:outline-none"
            >
              <Store size={18} className="text-pink-500" />
              <div className="text-left">
                <div className="text-[7px] uppercase font-bold leading-tight">Branch</div>
                <div className="text-sm ">Mirpur-1 (Main)</div>
              </div>
              <ChevronDown
                size={14}
                className={`transition-transform duration-300 ${branchDropdown ? "rotate-180" : ""}`}
              />
            </button>

            <div
              className={`absolute top-full mt-2 left-0 bg-white border border-gray-200 rounded-lg shadow-lg p-2 w-44 z-50 origin-top-right transition-all duration-300 ${
                branchDropdown ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 -translate-y-2 pointer-events-none"
              }`}
            >
              <button className="w-full text-center px-4 py-2 hover:bg-pink-50 rounded text-sm transition-colors">
                Mirpur-1 (Main)
              </button>
              <button className="w-full text-center px-4 py-2 hover:bg-pink-50 rounded text-sm transition-colors">
                Banani Branch
              </button>
            </div>
          </div>

          {/* Language Dropdown - Desktop Only */}
          <div className="relative hidden md:block" ref={languageRef}>
            <button
              onClick={() => setLanguageDropdown(!languageDropdown)}
              className="flex items-center gap-2 px-0 md:px-2 lg:px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <Globe size={14} className="text-gray-600" />
              <span className="text-sm">English</span>
              <ChevronDown size={14} className={`transition-transform duration-300 ${languageDropdown ? "rotate-180" : ""}`} />
            </button>

            <div
              className={`absolute top-full mt-2 right-0 bg-white border border-gray-200 rounded-lg shadow-lg p-2 w-40 z-50 transition-all duration-300 ${
                languageDropdown ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"
              }`}
            >
              <button className="w-full text-left px-4 py-2 hover:bg-pink-50 rounded text-sm transition-colors">English</button>
              <button className="w-full text-left px-4 py-2 hover:bg-pink-50 rounded text-sm transition-colors">বাংলা</button>
            </div>
          </div>

          {/* Bookmark - Desktop Only */}
          <button className="hidden md:flex p-2 bg-orange-50 rounded-lg hover:bg-orange-100 transition-colors">
            <Bookmark size={18} className="text-orange-500" />
          </button>

          {/* Sidebar Toggle - All Devices */}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 bg-pink-100 rounded-lg hover:bg-pink-200 transition-colors"
          >
            {sidebarOpen ? <ListX size={20} className="text-pink-500" /> : <ListPlus size={20} className="text-pink-500" />}
          </button>

          {/* Profile Dropdown */}
          <div className="relative" ref={profileRef}>
            <button
              onClick={() => setProfileDropdown(!profileDropdown)}
              className="flex items-center gap-2 hover:opacity-80 transition-opacity"
            >
              <img
                src={profileImg}
                alt="Profile"
                className="w-9 h-9 md:w-11 md:h-11 rounded-full border-2 border-pink-200 object-cover"
              />
              <div className="hidden sm:block text-left">
                <div className="text-[10px] text-gray-500 font-bold uppercase">Hello</div>
                <div className="text-sm font-bold text-gray-800 leading-tight">John Doe</div>
              </div>
              <ChevronDown size={14} className="hidden sm:block text-gray-400" />
            </button>

            <div
              className={`absolute top-full mt-4 right-0 bg-white border border-gray-200 rounded-xl shadow-2xl p-4 w-72 z-50 transition-all duration-300 ${
                profileDropdown ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 -translate-y-2 pointer-events-none"
              }`}
            >
              <div className="text-center mb-4 pb-4 border-b border-gray-100">
                <img src={profileImg} alt="Profile" className="w-16 h-16 rounded-full mx-auto mb-2 border-2 border-pink-300" />
                <div className="font-bold text-gray-800">John Doe</div>
                <div className="text-xs text-gray-500">admin@example.com</div>
                <div className="text-sm font-bold text-pink-600 mt-2">Balance: ৳1,250</div>
              </div>
              <div className="space-y-1">
                <button className="w-full text-left px-4 py-2.5 hover:bg-pink-50 rounded-lg text-sm transition-colors">✏️ Edit Profile</button>
                <button className="w-full text-left px-4 py-2.5 hover:bg-pink-50 rounded-lg text-sm transition-colors">🔒 Change Password</button>
                <button className="w-full text-left px-4 py-2.5 hover:bg-red-50 text-red-500 rounded-lg text-sm font-medium transition-colors">🚪 Logout</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row: Mobile Only Secondary Actions */}
      <div className="flex items-center justify-between px-4 py-2 border-t border-gray-100 md:hidden bg-gray-50/50">
        <div className="relative">
          <button
            onClick={() => setBranchDropdown(!branchDropdown)}
            className="flex items-center gap-2 px-2 py-1 rounded-lg hover:bg-white transition-colors"
          >
            <Store size={16} className="text-pink-500" />
            <div className="text-left">
              <p className="text-[6px] font-bold uppercase leading-none">Branch</p>
              <p className="text-sm">Mirpur-1 (Main)</p>
            </div>
            <ChevronDown size={12} className="text-gray-400" />
          </button>
          
          {branchDropdown && (
            <div className="absolute left-0 top-full mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg py-1 z-50">
              <button className="w-full text-left px-4 py-2 text-sm hover:bg-pink-50">Mirpur-1 (Main)</button>
              <button className="w-full text-left px-4 py-2 text-sm hover:bg-pink-50">Banani Branch</button>
            </div>
          )}
        </div>

        <div className="flex items-center gap-3">
          <button onClick={() => setLanguageDropdown(!languageDropdown)} className="p-2 hover:bg-white rounded-lg transition-colors">
            <Globe size={18} className="text-pink-500" />
          </button>
          <button className="p-2 hover:bg-white rounded-lg transition-colors">
            <Bookmark size={18} className="text-pink-500" />
          </button>
        </div>
      </div>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 md:hidden transition-opacity"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </nav>
  );
};

export default Navbar;