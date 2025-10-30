"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { FaBars, FaTimes } from "react-icons/fa";
import logo from "../../app/favicon.ico";

export default function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <>
      <nav className="bg-dark p-3 flex items-center justify-between relative z-20 shadow-md">
        {/* Left: Logo + Brand */}
        <Link href="/" className="flex items-center space-x-2">
          <Image
            src={logo}
            alt="G-Agric Logo"
            width={48}
            height={48}
            className="rounded-full"
          />
          <h1 className="text-2xl text-gold font-black tracking-wide">
            G-Agric
          </h1>
        </Link>

        {/* Right: Desktop links */}
        <div className="hidden sm:flex items-center space-x-6 text-white font-medium">
          <Link href="/" className="hover:text-gold transition-colors">
            Home
          </Link>
          <Link
            href="https://docs.google.com/forms/d/e/1FAIpQLSc1tKAFQhipfghtJCp_KMoAGMR5SqN1TpKLHie7sK4MD2Fj3A/viewform?usp=header"
            className="hover:text-gold transition-colors"
          >
            Feedback
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={toggleMenu}
          className="sm:hidden text-white text-2xl focus:outline-none"
        >
          {isMenuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-10"
          onClick={toggleMenu}
        />
      )}

      {/* Mobile Slide-in Menu */}
      <div
        className={`fixed top-0 right-0 w-3/4 h-full bg-dark text-white p-6 z-30 shadow-lg transform transition-transform duration-300 sm:hidden ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-xl font-bold">Menu</h2>
          <FaTimes className="text-2xl cursor-pointer" onClick={toggleMenu} />
        </div>

        <div className="flex flex-col space-y-6 text-lg">
          <Link href="#home" onClick={toggleMenu} className="hover:text-gold">
            Home
          </Link>
          <Link
            href="#feedback"
            onClick={toggleMenu}
            className="hover:text-gold"
          >
            Feedback
          </Link>
        </div>
      </div>
    </>
  );
}
