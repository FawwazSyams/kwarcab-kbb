"use client";

import React from 'react';
import { FaFacebookF, FaInstagram, FaYoutube, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-primary text-white pt-20 pb-10 border-t-4 border-primary mt-auto">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Logo & About */}
          <div className="col-span-1 md:col-span-2">
            <a href="/" className="flex items-center gap-2 md:gap-3 hover:opacity-90 transition-opacity mb-6 w-fit">
              <img src="/icons/logo.png" alt="Logo" className="w-12 h-auto md:w-14 md:h-14 object-contain bg-white rounded-full p-1 shadow-md" />
              <div className="flex flex-col">
                <span className="font-extrabold text-xl md:text-2xl tracking-tight text-white uppercase leading-none">Gerakan Pramuka</span>
                <span className="font-bold text-[0.75rem] md:text-xs tracking-wider text-white uppercase mt-1">Kwartir Cabang Bandung Barat</span>
              </div>
            </a>
            <p className="text-white leading-relaxed max-w-md">
              Portal resmi Gerakan Pramuka Kwartir Cabang Kabupaten Bandung Barat.
              Bersama kita bangun generasi muda yang berkarakter, tangguh, dan peduli sesama.
            </p>
            <div className="flex gap-4 mt-8">
              <a href="#" aria-label="Facebook" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary hover:text-pramuka-brown-dark transition-all text-lg">
                <FaFacebookF />
              </a>
              <a href="https://instagram.com/pramukakbb_mantap/" aria-label="Instagram" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary hover:text-pramuka-brown-dark transition-all text-lg">
                <FaInstagram />
              </a>
              <a href="#" aria-label="YouTube" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary hover:text-pramuka-brown-dark transition-all text-lg">
                <FaYoutube />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-primary">Tautan Cepat</h4>
            <ul className="space-y-4 text-white">
              <li><a href="/#beranda" className="text-white hover:text-pramuka-brown-dark transition-colors">Beranda</a></li>
              <li><a href="/#tentang" className="text-white hover:text-pramuka-brown-dark transition-colors">Tentang Kami</a></li>
              <li><a href="/#kegiatan" className="text-white hover:text-pramuka-brown-dark transition-colors">Kegiatan</a></li>
              <li><a href="#" className="text-white hover:text-pramuka-brown-dark transition-colors">Berita & Informasi</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-primary">Hubungi Kami</h4>
            <ul className="space-y-4 text-white">
              <li className="flex gap-3">
                <span><FaMapMarkerAlt /></span>
                <p>Kantor Satpol PP Gedung D Komplek Pemda Kabupaten Bandung Barat 40552</p>
              </li>
              <li className="flex gap-3">
                <span><FaEnvelope /></span>
                <a href="mailto:kwarcab0926akukita@gmail.com">kwarcab0926akukita@gmail.com</a>
              </li>
              <li className="flex gap-3">
                <span><FaPhone /></span>
                <p>(022) 1234567</p>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-white mb-8"></div>

        {/* Copyright */}
        <div className="text-left text-sm text-white">
          <p>&copy; {new Date().getFullYear()} Gerakan Pramuka Kwarcab Kabupaten Bandung Barat.</p>
        </div>
        <div className="text-right text-sm text-white">
          <p>Powered by <span className='font-bold text-white hover:text-pramuka-brown-dark transition-colors'><a href="https://syamsdev.id" target='_blank'>SyamsDev</a></span></p>
        </div>
      </div>
    </footer>
  );
}
