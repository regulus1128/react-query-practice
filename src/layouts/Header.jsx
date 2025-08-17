import React from "react";
import { NavLink } from "react-router-dom";

const Header = () => {
  return (
    <div>
      <header className="bg-gray-900 text-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          {/* Logo */}
          <h1 className="text-2xl font-bold tracking-wide">MyWebsite</h1>

          {/* Nav Links */}
          <nav className="space-x-6">

          <NavLink to="/">
              <span className="hover:text-gray-300 transition-colors">Home </span>

            </NavLink>
            
            <NavLink to="/rq">
              <span className="hover:text-gray-300 transition-colors">Fetch </span>

            </NavLink>
            <a href="#" className="hover:text-gray-300 transition-colors">
              About
            </a>
            <a href="#" className="hover:text-gray-300 transition-colors">
              Services
            </a>
            <a href="#" className="hover:text-gray-300 transition-colors">
              Contact
            </a>
          </nav>
        </div>
      </header>
    </div>
  );
};

export default Header;
