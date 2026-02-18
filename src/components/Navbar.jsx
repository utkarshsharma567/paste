import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const linkClasses = ({ isActive }) =>
    `relative pb-1 transition-all duration-300
     ${
       isActive
         ? "text-indigo-400 after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-full after:bg-indigo-400"
         : "text-slate-300 hover:text-white"
     }`;

  return (
    <nav className="bg-[#0f172a] border-b border-slate-800">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <h1 className="text-xl font-bold text-white tracking-wide">
          Paste<span className="text-indigo-400">App</span>
        </h1>

        {/* Links */}
        <div className="flex gap-8 text-base font-medium">
          <NavLink to="/" className={linkClasses}>
            Home
          </NavLink>

          <NavLink to="/pastes" className={linkClasses}>
            Pastes
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
