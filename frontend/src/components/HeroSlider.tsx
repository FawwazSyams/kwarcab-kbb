"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';

const slides = [
  {
    id: 1,
    image: '/images/activity1.png',
    title: 'Pramuka KBB',
    highlight: 'Adaptif & Inovatif',
    desc: 'Selamat datang di portal resmi. Bersama kita bangun generasi muda yang berkarakter, tangguh, dan peduli sesama di Kabupaten Bandung Barat.'
  },
  {
    id: 2,
    image: '/images/activity2.png',
    title: 'Jambore',
    highlight: 'Cabang',
    desc: 'Membangun kebersamaan dan keterampilan anggota muda melalui kegiatan perkemahan tingkat cabang yang edukatif dan menyenangkan.'
  },
  {
    id: 3,
    image: '/images/activity1.png', // Using activity1 as placeholder for third slide
    title: 'Bakti',
    highlight: 'Masyarakat',
    desc: 'Darma bakti Pramuka untuk masyarakat. Berperan aktif dalam pelestarian lingkungan, tanggap bencana, dan berbagai kegiatan sosial.'
  }
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="beranda" className="relative w-full h-[100vh] min-h-[600px] overflow-hidden bg-black">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === current ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
        >
          <Image
            src={slide.image}
            alt={slide.title}
            fill
            className={`object-cover transition-transform duration-[10000ms] ease-linear ${index === current ? 'scale-110' : 'scale-100'}`}
            priority={index === 0}
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20 z-10"></div>

          <div className="absolute inset-0 z-20 flex flex-col justify-center items-center text-center px-6 mt-16">
            <div className={`transform transition-all duration-1000 delay-300 ${index === current ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6 max-w-4xl mx-auto drop-shadow-lg">
                {slide.title} <span className="text-primary">{slide.highlight}</span>
              </h1>
              <p className="text-sm md:text-lg lg:text-xl text-gray-200 leading-relaxed max-w-2xl mx-auto drop-shadow-md">
                {slide.desc}
              </p>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Indicators */}
      <div className="absolute bottom-10 left-0 right-0 z-30 flex justify-center gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 focus:outline-none ${index === current ? 'bg-primary w-8' : 'bg-white/50 hover:bg-white/80'}`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
