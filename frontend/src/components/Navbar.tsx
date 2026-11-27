"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FaBars, FaTimes } from 'react-icons/fa';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  // Don't render Navbar on auth pages
  if (pathname === '/login' || pathname === '/register') {
    return null;
  }

  const toggleMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="fixed top-6 left-0 right-0 z-50 mx-auto w-[92%] max-w-6xl">
      <div className="bg-white/70 backdrop-blur-xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-white/50 rounded-full px-6 lg:px-10 h-16 md:h-20 flex items-center justify-between relative z-50">
        <a href="/" className="flex items-center gap-1 md:gap-3 hover:opacity-90 transition-opacity">
          <img src="/icons/logo.png" alt="Logo" className="w-8 h-8 md:w-7 md:h-auto object-contain" />
          <div className="flex flex-col">
            <span className="font-extrabold text-sm md:text-2xl tracking-tight text-pramuka-brown-dark uppercase leading-none">Gerakan Pramuka</span>
            <span className="font-bold text-[0.6rem] md:text-xs tracking-wider text-pramuka-brown-dark uppercase mt-0.5 md:mt-1">Kwartir Cabang Bandung Barat</span>
          </div>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <nav className="flex gap-8 font-semibold text-pramuka-brown">
            <Link href="/#beranda" className="hover:text-primary transition-colors">Beranda</Link>
            <Link href="/#tentang" className="hover:text-primary transition-colors">Tentang</Link>
            <Link href="/#kegiatan" className="hover:text-primary transition-colors">Kegiatan</Link>
          </nav>
          <div className="h-6 w-px bg-zinc-300"></div>
          <Link href="/login" className="px-5 py-2 rounded-full bg-primary text-pramuka-brown-dark font-bold text-sm hover:bg-primary-dark transition-colors shadow-sm">
            Masuk
          </Link>
        </div>

        {/* Mobile Hamburger Icon */}
        <button
          className="md:hidden flex items-center text-pramuka-brown-dark text-xl p-2 focus:outline-none"
          onClick={toggleMenu}
        >
          {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-20 left-0 right-0 bg-white/95 backdrop-blur-xl border border-white/50 rounded-3xl p-6 flex flex-col gap-4 shadow-2xl z-40 md:hidden transition-all">
          <Link href="/#beranda" className="font-semibold text-pramuka-brown hover:text-primary transition-colors" onClick={toggleMenu}>Beranda</Link>
          <div className="w-full h-px bg-zinc-200"></div>
          <Link href="/#tentang" className="font-semibold text-pramuka-brown hover:text-primary transition-colors" onClick={toggleMenu}>Tentang Kami</Link>
          <div className="w-full h-px bg-zinc-200"></div>
          <Link href="/#kegiatan" className="font-semibold text-pramuka-brown hover:text-primary transition-colors" onClick={toggleMenu}>Kegiatan</Link>
          <div className="w-full h-px bg-zinc-200"></div>
          <Link href="/login" className="text-center font-bold text-pramuka-brown-dark bg-primary hover:bg-primary-dark py-3 rounded-xl transition-colors" onClick={toggleMenu}>Masuk ke Portal</Link>
        </div>
      )}
    </header>
  );
}
