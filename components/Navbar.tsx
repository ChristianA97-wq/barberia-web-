"use client";

import { Menu } from "lucide-react";


export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md z-50 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white font-bold">
              B
            </div>
            <span className="text-xl font-bold text-slate-900">BarberIA</span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <a className="text-slate-600 hover:text-green-600 font-medium">
              Log In
            </a>
            <button className="bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-full font-bold transition">
              Probar Gratis
            </button>
          </div>

          <div className="md:hidden">
            <Menu className="w-6 h-6 text-slate-700" />
          </div>
        </div>
      </div>
    </nav>
  );
}
