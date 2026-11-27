"use client";

import Image from "next/image";
import HeroSlider from "@/components/HeroSlider";
import NewsCard from "@/components/NewsCard";
import { FaFacebookF, FaInstagram, FaYoutube } from 'react-icons/fa';

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-primary selection:text-white overflow-x-hidden relative">
      {/* Floating Social Media Sidebar (Desktop Only) */}
      <div className="hidden lg:flex fixed right-6 top-1/2 -translate-y-1/2 flex-col gap-4 z-50">
        <a href="#" aria-label="Facebook" className="w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center text-pramuka-brown-dark hover:bg-primary hover:text-white transition-all text-xl border border-zinc-100">
          <FaFacebookF />
        </a>
        <a href="#" aria-label="Instagram" className="w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center text-pramuka-brown-dark hover:bg-primary hover:text-white transition-all text-xl border border-zinc-100">
          <FaInstagram />
        </a>
        <a href="#" aria-label="YouTube" className="w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center text-pramuka-brown-dark hover:bg-primary hover:text-white transition-all text-xl border border-zinc-100">
          <FaYoutube />
        </a>
      </div>

      {/* Hero / Landing Section */}
      <HeroSlider />

      {/* Tentang Section */}
      <section id="tentang" className="py-15 bg-zinc-50 border-t border-zinc-200/60 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20" data-aos="fade-up">
            <h2 className="text-primary font-extrabold tracking-widest uppercase text-sm mb-3">Tentang Kami</h2>
            <h3 className="text-3xl lg:text-4xl font-bold text-pramuka-brown-dark mb-6">Mengenal Kwarcab Bandung Barat</h3>
            <div className="w-24 h-1.5 bg-primary mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            {/* Column 1: Profil Kak Ludi */}
            <div className="lg:col-span-4 relative group w-full max-w-[320px] mx-auto lg:mx-0" data-aos="fade-right">
              <div className="absolute inset-0 translate-x-4 translate-y-4 -z-10 transition-transform duration-500 ease-out group-hover:translate-x-6 group-hover:translate-y-6"></div>
              <div className="relative rounded-3xl overflow-hidden aspect-[3/4] shadow-xl">
                <Image
                  src="/images/kak-ludi.png"
                  alt="Kak Ludi Awaludin"
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  sizes="(max-width: 600px) 80vw, 400px"
                />
                <div className="absolute bottom-0 left-0 w-full p-6 pt-24 bg-gradient-to-t from-white via-white/80 to-transparent">
                  <h3 className="text-pramuka-brown-dark text-lg font-extrabold tracking-wide">Kak Ludi Awaludin, S.IP., M.Si.</h3>
                  <p className="text-primary font-semibold mt-1 text-sm">Ketua Kwartir Cabang Gerakan Pramuka Bandung Barat</p>
                </div>
              </div>
            </div>

            {/* Column 2: Teks Tentang Kami */}
            <div className="lg:col-span-4 space-y-6 text-gray-600 leading-relaxed text-lg text-justify" data-aos="fade-up" data-aos-delay="200">
              <p>
                Gerakan Pramuka Kwartir Cabang (Kwarcab) Kabupaten Bandung Barat merupakan wadah pembinaan generasi muda di wilayah Kabupaten Bandung Barat. Kami berkomitmen untuk menyelenggarakan pendidikan kepramukaan yang berlandaskan pada Sistem Among, Prinsip Dasar Kepramukaan, dan Metode Kepramukaan.
              </p>
              <p>
                Dengan mengedepankan semangat persaudaraan dan gotong royong, Kwarcab KBB aktif dalam berbagai kegiatan sosial, pelestarian alam, serta pengembangan kapasitas kepemimpinan anggota muda untuk menyongsong masa depan bangsa yang gemilang.
              </p>
            </div>

            {/* Column 3: Stats */}
            <div className="lg:col-span-4 grid grid-cols-2 gap-4 sm:gap-6" data-aos="fade-left" data-aos-delay="400">
              <div className="space-y-4 sm:space-y-6">
                <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-sm border border-zinc-100 h-40 sm:h-48 flex flex-col justify-center transform transition hover:-translate-y-1 hover:shadow-md">
                  <h4 className="text-4xl sm:text-5xl font-black text-primary mb-2">16</h4>
                  <p className="text-xs sm:text-sm font-bold text-gray-400 uppercase tracking-wide">Kwartir Ranting</p>
                </div>
                <div className="bg-pramuka-brown-dark p-6 sm:p-8 rounded-3xl shadow-lg h-48 sm:h-56 flex flex-col justify-center text-white transform transition hover:-translate-y-1 hover:shadow-xl">
                  <h4 className="text-4xl sm:text-5xl font-black text-primary mb-2">5K+</h4>
                  <p className="text-xs sm:text-sm font-semibold opacity-80 uppercase tracking-wide">Gugus Depan</p>
                </div>
              </div>
              <div className="space-y-4 sm:space-y-6 pt-8 sm:pt-12">
                <div className="bg-primary p-6 sm:p-8 rounded-3xl shadow-lg h-48 sm:h-56 flex flex-col justify-center text-pramuka-brown-dark transform transition hover:-translate-y-1 hover:shadow-xl">
                  <h4 className="text-4xl sm:text-5xl font-black mb-2">50K+</h4>
                  <p className="text-xs sm:text-sm font-bold uppercase tracking-wide opacity-90">Anggota Aktif</p>
                </div>
                <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-sm border border-zinc-100 h-40 sm:h-48 flex flex-col justify-center transform transition hover:-translate-y-1 hover:shadow-md">
                  <h4 className="text-4xl sm:text-5xl font-black text-pramuka-brown-dark mb-2">2007</h4>
                  <p className="text-xs sm:text-sm font-bold text-gray-400 uppercase tracking-wide">Tahun Berdiri</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Kegiatan Section */}
      <section id="kegiatan" className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-14">
            <div className="max-w-2xl" data-aos="fade-right">
              <h2 className="text-primary font-extrabold tracking-widest uppercase text-sm mb-3">Kegiatan</h2>
              <h3 className="text-3xl lg:text-4xl font-bold text-pramuka-brown-dark mb-4">Agenda Kegiatan Terkini</h3>
              <div className="w-24 h-1.5 bg-primary rounded-full"></div>
            </div>
            <a href="#" className="hidden md:inline-flex items-center gap-2 font-bold text-primary hover:text-primary-dark transition-colors border-b-2 border-transparent hover:border-primary-dark pb-1" data-aos="fade-left" data-aos-delay="100">
              Lihat Semua Kegiatan <span>&rarr;</span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <NewsCard
              image="/images/activity1.png"
              date="12 Agu 2026"
              title="Pelaksanaan Kemah Bakti Pramuka Peduli KBB"
              excerpt="Kegiatan kemah bakti yang diikuti oleh ratusan anggota penegak dan pandega se-Bandung Barat sebagai wujud nyata pengabdian masyarakat di desa binaan."
              badgeColor="primary"
              delay={1}
            />
            <NewsCard
              image="/images/activity2.png"
              date="05 Agu 2026"
              title="Kursus Pembina Pramuka Mahir Tingkat Dasar"
              excerpt="Peningkatan kapasitas dan kompetensi pembina pramuka Kwarcab KBB melalui kursus KMD yang diselenggarakan secara komprehensif di Pusdiklatcab."
              badgeColor="primary"
              delay={2}
            />
            <NewsCard
              image="/images/activity1.png"
              date="28 Jul 2026"
              title="Aksi Bersih Lingkungan Situ Ciburuy"
              excerpt="Aksi nyata Gerakan Pramuka Kwarcab KBB dalam menjaga kelestarian alam dan lingkungan di kawasan wisata Situ Ciburuy yang melibatkan partisipasi aktif warga."
              badgeColor="primary"
              delay={3}
            />
          </div>
          
          <div className="mt-10 text-center md:hidden">
            <a href="#" className="inline-flex items-center justify-center gap-2 font-bold text-white bg-primary px-8 py-3.5 rounded-2xl shadow-[0_4px_15px_rgb(0,0,0,0.1)] hover:shadow-[0_8px_25px_rgb(0,0,0,0.15)] hover:-translate-y-1 hover:bg-primary-dark transition-all">
              Lihat Semua Kegiatan <span>&rarr;</span>
            </a>
          </div>
        </div>
      </section>

      {/* Warta Section */}
      <section id="warta" className="py-24 bg-zinc-50 relative border-t border-zinc-200/60">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-14">
            <div className="max-w-2xl" data-aos="fade-right">
              <h2 className="text-primary font-extrabold tracking-widest uppercase text-sm mb-3">Warta Pramuka</h2>
              <h3 className="text-3xl lg:text-4xl font-bold text-pramuka-brown-dark mb-4">Berita & Informasi Terbaru</h3>
              <div className="w-24 h-1.5 bg-primary rounded-full"></div>
            </div>
            <a href="#" className="hidden md:inline-flex items-center gap-2 font-bold text-primary hover:text-primary-dark transition-colors border-b-2 border-transparent hover:border-primary-dark pb-1" data-aos="fade-left" data-aos-delay="100">
              Lihat Semua Warta <span>&rarr;</span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <NewsCard
              image="/images/activity2.png"
              date="10 Agu 2026"
              title="Kunjungan Kerja Kwarda Jawa Barat ke Kwarcab KBB"
              excerpt="Ketua Kwarda Jawa Barat beserta rombongan melakukan peninjauan fasilitas dan program kerja di Kwarcab Bandung Barat."
              badgeColor="dark"
              delay={1}
            />
            <NewsCard
              image="/images/activity1.png"
              date="01 Agu 2026"
              title="Pengukuhan Pramuka Garuda Tahun 2026"
              excerpt="Bupati Kabupaten Bandung Barat secara resmi mengukuhkan puluhan Pramuka Garuda tingkat Siaga, Penggalang, dan Penegak."
              badgeColor="dark"
              delay={2}
            />
            <NewsCard
              image="/images/activity2.png"
              date="25 Jul 2026"
              title="Pencanangan Program Pramuka Produktif"
              excerpt="Inovasi Kwarcab KBB dalam mendorong kemandirian ekonomi melalui program pelatihan kewirausahaan bagi anggota Penegak dan Pandega."
              badgeColor="dark"
              delay={3}
            />
          </div>
          
          <div className="mt-10 text-center md:hidden">
            <a href="#" className="inline-flex items-center justify-center gap-2 font-bold text-white bg-primary px-8 py-3.5 rounded-2xl shadow-[0_4px_15px_rgb(0,0,0,0.1)] hover:shadow-[0_8px_25px_rgb(0,0,0,0.15)] hover:-translate-y-1 hover:bg-primary-dark transition-all">
              Lihat Semua Warta <span>&rarr;</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
