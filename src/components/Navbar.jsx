import React from "react";

export default function Navbar(){
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50 backdrop-blur-sm bg-white/90">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="font-bold text-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-transparent bg-clip-text">EZ Works</div>
        <div className="hidden md:flex gap-8">
          <a className="hover:text-blue-600 transition-colors duration-200 font-medium">Home</a>
          <a className="hover:text-blue-600 transition-colors duration-200 font-medium">About</a>
          <a className="hover:text-blue-600 transition-colors duration-200 font-medium">Contact</a>
        </div>
      </div>
    </nav>
  );
}
