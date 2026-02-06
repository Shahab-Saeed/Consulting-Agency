"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";

const Navbar = ({ darkMode, setDarkMode }) => {
  const [open, setOpen] = useState(false);
  const [animate, setAnimate] = useState(false); // for slide-down animation
  const menuRef = useRef(null);

  // Trigger navbar animation on page load
  useEffect(() => {
    setAnimate(true);
  }, []);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setOpen(false);
    }
  };

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    if (open) document.addEventListener("mousedown", handleClickOutside);
    else document.removeEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 backdrop-blur-md border-b transition-colors duration-300 ${
        darkMode ? "bg-[#0B1120] border-[#222]" : "bg-white/30 border-white/20"
      }`}
    >
      <div
        className={`max-w-7xl mx-auto px-6 h-16 flex items-center justify-between transition-all duration-700 ${
          animate ? "translate-y-0 opacity-100" : "-translate-y-20 opacity-0"
        }`}
      >
        {/* Logo */}
        <div
          onClick={() => scrollToSection("home")}
          className="cursor-pointer flex items-center transition-all duration-700"
        >
          <Image
            src={darkMode ? "/assets/logo_dark.svg" : "/assets/logo.svg"}
            alt="Logo"
            width={120}
            height={30}
            className="transition-all duration-700"
          />
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {["home", "services", "work", "contact"].map((item) => (
            <button
              key={item}
              onClick={() => scrollToSection(item)}
              className={`cursor-pointer transition transform hover:scale-105 duration-200 ${
                darkMode
                  ? "text-white hover:text-gray-300"
                  : "text-gray-700 hover:text-black"
              }`}
            >
              {item === "work"
                ? "Our Work"
                : item.charAt(0).toUpperCase() + item.slice(1)}
            </button>
          ))}
        </div>

        {/* Desktop Moon/Sun + Connect Button */}
        <div className="hidden md:flex items-center gap-4">
          <Image
            src={darkMode ? "/assets/sun_icon.svg" : "/assets/moon_icon.svg"}
            alt="Theme"
            width={32}
            height={32}
            className="rounded-full cursor-pointer border-2 border-purple-500 p-1 transition-all duration-300"
            onClick={toggleDarkMode}
          />

          <button
            onClick={() => scrollToSection("contact")}
            className={`cursor-pointer flex items-center gap-2 px-4 py-2 rounded-full font-medium text-sm transition transform hover:scale-105 duration-200 ${
              darkMode
                ? "bg-gradient-to-r from-purple-700 to-blue-700 text-white"
                : "bg-gradient-to-r from-purple-500 to-blue-500 text-white"
            }`}
          >
            Connect <span>→</span>
          </button>
        </div>

        {/* Mobile Menu Icons */}
        <div className="flex md:hidden items-center gap-4">
          <Image
            src={darkMode ? "/assets/sun_icon.svg" : "/assets/moon_icon.svg"}
            alt="Theme"
            width={32}
            height={32}
            className="rounded-full cursor-pointer transition-all duration-300"
            onClick={toggleDarkMode}
          />

          <button onClick={() => setOpen(!open)} className="cursor-pointer">
            {open ? (
              <X size={26} color={darkMode ? "#fff" : "#000"} />
            ) : (
              <Menu size={26} color={darkMode ? "#fff" : "#000"} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div
          ref={menuRef}
          className={`md:hidden transition-colors duration-300 ${
            darkMode ? "bg-[#0B1120] border-[#222]" : "bg-white border-t"
          }`}
        >
          <div className="flex flex-col gap-4 px-6 py-6">
            {["home", "services", "work", "contact"].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className={`cursor-pointer text-left transition transform hover:scale-105 duration-200 ${
                  darkMode
                    ? "text-white hover:text-gray-300"
                    : "text-gray-700 hover:text-black"
                }`}
              >
                {item === "work"
                  ? "Our Work"
                  : item.charAt(0).toUpperCase() + item.slice(1)}
              </button>
            ))}

            <button
              onClick={() => scrollToSection("contact")}
              className={`cursor-pointer mt-4 flex items-center justify-center gap-2 px-4 py-2 rounded-full text-white text-sm font-medium transition transform hover:scale-105 duration-200 ${
                darkMode
                  ? "bg-gradient-to-r from-purple-700 to-blue-700"
                  : "bg-gradient-to-r from-purple-500 to-blue-500"
              }`}
            >
              Connect <span>→</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
