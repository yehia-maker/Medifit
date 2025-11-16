import { faBars, faSearch, faShoppingBasket, faTimes } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="shadow-md p-4 m bg-orange-800 fixed w-full top-0 z-50 ">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo */}
        <Link to="/home" className="flex items-center space-x-2 text-white">
          <FontAwesomeIcon icon={faShoppingBasket} className="text-2xl" />
          <span className="text-2xl font-bold">Medifit</span>
        </Link>

        {/* Hamburger Icon (mobile only) */}
        <button
          className="text-white text-2xl md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <FontAwesomeIcon icon={menuOpen ? faTimes : faBars} />
        </button>

        {/* Menu Links */}
        <div
          className={`${
            menuOpen ? "block" : "hidden"
          } absolute md:static top-16 left-0 w-full md:w-auto bg-orange-800 md:bg-transparent md:flex md:space-x-6 text-center md:text-left`}
        >
          <div className="flex flex-col md:flex-row items-center md:space-x-4 py-2 md:py-0">
            <Link
              to="/home"
              className={getNavLinkClass(location, "/home")}
              onClick={() => setMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/shop"
              className={getNavLinkClass(location, "/shop")}
              onClick={() => setMenuOpen(false)}
            >
              Shop
            </Link>
            
            <Link
              to="/aboutus"
              className={getNavLinkClass(location, "/aboutus")}
              onClick={() => setMenuOpen(false)}
            >
              About
            </Link>
            <Link
              to="/contactus"
              className={getNavLinkClass(location, "/contactus")}
              onClick={() => setMenuOpen(false)}
            >
              Contact
            </Link>
          </div>
        </div>

        {/* Icons (right side) */}
        <div className="hidden md:flex items-center space-x-3 text-white">
          <FontAwesomeIcon icon={faSearch} className="text-2xl cursor-pointer" />
          <FontAwesomeIcon icon={faShoppingBasket} className="text-2xl cursor-pointer" />
        </div>
      </div>
    </nav>
  );
}

// Helper function for active link styling
function getNavLinkClass(location, path) {
  return `block rounded-md px-3 py-2 text-base font-medium transition-all duration-200 ${
    location.pathname === path
      ? "bg-gray-900 text-white"
      : "text-white hover:bg-gray-700 hover:text-white"
  }`;
}
