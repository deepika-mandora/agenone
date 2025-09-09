import React from 'react';

import Logo from '../assets/images/Logo.png';
export default function TopHeader() {
  return (
    <header className="w-full bg-[#0A0F1A] text-white">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 md:px-6 py-4">
        <div className="flex items-center gap-2">
          <img src={Logo} alt="Agenone" className="h-7 w-auto" />
          <span className="sr-only">Agenone</span>
        </div>
        <nav className="hidden md:block">
          <ul className="flex items-center gap-8 text-sm text-gray-300">
            <li className="hover:text-white cursor-pointer">Home</li>
            <li className="hover:text-white cursor-pointer">Services</li>
            <li className="hover:text-white cursor-pointer">Project</li>
            <li className="hover:text-white cursor-pointer">About Us</li>
          </ul>
        </nav>
        <button className="ml-6 bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-medium px-4 py-2 rounded-full">
          Contact Us
        </button>
      </div>
    </header>
  );
}


