'use client';

import Image from 'next/image';
import {
  FaInstagram,
  FaTwitter,
  FaTiktok,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from 'react-icons/fa';
import logo from '../../app/favicon.ico';

export default function Footer() {
  return (
    <footer className="bg-[#1A1A1A] text-white">
      <div className="grid md:grid-cols-2 gap-10 px-8 md:px-20 py-8">
        {/* Left Section */}
        <div>
          <section className="flex items-center md:mx-4 space-x-2 mb-4">
            <div id="logo" className="w-12 h-12 relative">
              <Image src={logo} alt="GAgric logo" fill className="rounded-full" />
            </div>
            <h1 className="text-xl text-gold font-black">GAgric</h1>
          </section>

          <p className="text-gray-300 mb-4">Get to us on our social handles</p>
          <div className="flex gap-4">
            <FaInstagram className="text-2xl hover:text-yellow-600 cursor-pointer" />
            <FaTwitter className="text-2xl hover:text-yellow-600 cursor-pointer" />
            <FaTiktok className="text-2xl hover:text-yellow-600 cursor-pointer" />
          </div>
        </div>

        {/* Right Section */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Contact Us</h2>
          <ul className="space-y-3 text-gray-300">
            <li className="flex items-center gap-3">
              <FaPhoneAlt /> +256 709 356364 || +256 776 190925
            </li>
            <li className="flex items-center gap-3">
              <FaEnvelope /> gagric@info.gmail
            </li>
            <li className="flex items-center gap-3">
              <FaMapMarkerAlt /> Kampala, Uganda
            </li>
          </ul>

          {/* <div className="mt-4 flex">
            <input
              type="text"
              placeholder="Enter email"
              className="w-full px-4 py-2 border border-amber-50 text-amber-50 rounded-l-md bg-transparent focus:outline-none"
            />
            <button className="bg-green-800 px-4 py-2 rounded-r-md text-white hover:bg-green-700">
              ➤
            </button>
          </div> */}
        </div>
      </div>

      <div className="mt-10 text-center bg-black py-3 text-yellow-600 text-sm">
        All rights reserved @shamdev/2025.
      </div>
    </footer>
  );
}
