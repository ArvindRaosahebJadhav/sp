import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ICONS, CONTACT_INFO } from "../../constants";
import Logo from "../../img/logo2.png";

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Products", path: "/products" },
    { name: "Rental", path: "/rental" },
    { name: "Services", path: "/services" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      {/* Top Bar */}
      <div className="bg-blue-900 text-white py-2 hidden md:block">
        <div className="container mx-auto px-4 flex justify-between items-center text-sm">
          <div className="flex space-x-4">
            <span className="flex items-center gap-1 font-medium">
              <ICONS.Phone /> {CONTACT_INFO.phone}
            </span>
            <span className="opacity-80">{CONTACT_INFO.hours}</span>
          </div>
          <div className="font-bold tracking-tight">
            Authorized Mahindra Powerol Dealer
          </div>
        </div>
      </div>

      <nav className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          {/* Logo Replacement */}
          <Link to="/" className="flex items-center gap-3">
            <img
              src={Logo}
              alt="Super Power Systems Logo"
              className="h-12 md:h-14 object-contain"
            />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`font-bold text-sm uppercase tracking-wider transition-colors duration-200 ${
                  location.pathname === link.path
                    ? "text-red-600 border-b-2 border-red-600"
                    : "text-gray-700 hover:text-blue-900"
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/contact"
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-2.5 rounded-md font-black tracking-wide transition-all shadow-lg active:scale-95"
            >
              GET A QUOTE
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8 text-blue-900"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16m-7 6h7"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Nav Overlay */}
        {isOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-white border-t border-gray-100 shadow-2xl py-8 px-6 animate-in slide-in-from-top-4">
            <div className="flex flex-col space-y-5">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-xl font-black uppercase tracking-tight ${
                    location.pathname === link.path
                      ? "text-red-600"
                      : "text-gray-900"
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/contact"
                className="bg-blue-900 text-white text-center py-4 rounded-xl font-black text-lg shadow-xl"
                onClick={() => setIsOpen(false)}
              >
                REQUEST QUOTE
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
