import React, { useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const menuItems = [
    { label: "Home", href: "#" },
    { label: "Gallery", href: "#" },
    { label: "Projects", href: "#" },
    { label: "Contact", href: "#" },
  ];

  return (
    <>
      <nav className="bg-[#d62828] h-20 flex items-center px-6 md:px-10 shadow-md sticky top-0 z-50">
        {/* Logo */}
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-white tracking-wide cursor-pointer">
            Nischal
          </h1>
        </div>

        {/* Desktop Navigation Links */}
        <ul className="hidden md:flex gap-8 text-white font-medium">
          {menuItems.map((item, index) => (
            <li
              key={index}
              className="cursor-pointer hover:text-gray-200 transition duration-200"
            >
              {item.label}
            </li>
          ))}
        </ul>

        {/* Mobile Hamburger Button */}
        <button
          className="md:hidden text-white p-2"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 ${
          isMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        } md:hidden`}
        onClick={() => setIsMenuOpen(false)}
      />

      {/* Mobile Menu Panel */}
      <div
        className={`fixed top-20 right-0 h-[calc(100vh-5rem)] w-64 bg-[#d62828] shadow-lg z-40 transform transition-transform duration-300 ease-in-out ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        } md:hidden`}
      >
        <ul className="flex flex-col p-6 text-white font-medium">
          {menuItems.map((item, index) => (
            <li
              key={index}
              className="py-4 border-b border-white/20 last:border-b-0"
            >
              <a
                href={item.href}
                className="block cursor-pointer hover:text-gray-200 transition duration-200 text-lg"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default Navbar;