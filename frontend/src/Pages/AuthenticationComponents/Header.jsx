import React from "react";
import { NavLink } from "react-router-dom";
import Logo from "../../images/logo.png";

function Header() {
  return (
    <nav className="bg-white w-full">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        
        <div className="flex items-center">
          <img src={Logo} alt="Logo" className="h-8 w-8 mr-2" />
          <NavLink to="/" className="text-orange-600 text-lg font-semibold">
            LearnFinity
          </NavLink>
        </div>

        <div className="flex items-center space-x-6">
          <NavLink
            to="/register"
            className="text-orange-600 font-medium hover:text-orange-700 transition"
          >
            Register
          </NavLink>
          <NavLink
            to="/login"
            className="text-orange-600 font-medium hover:text-orange-700 transition"
          >
            Login
          </NavLink>
        </div>

      </div>
    </nav>
  );
}

export default Header;
