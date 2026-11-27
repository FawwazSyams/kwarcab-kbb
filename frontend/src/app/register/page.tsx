import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FaGoogle, FaFacebookF } from 'react-icons/fa';
import DriftWall from '@/components/DriftWall';

const activityPhotos = [
  { image: '/images/activity1.png', title: 'Kegiatan Pramuka 1' },
  { image: '/images/activity2.png', title: 'Kegiatan Pramuka 2' },
  { image: '/images/pramuka-beraksi.jpg', title: 'Pramuka Beraksi' },
  { image: '/images/kak-ludi.png', title: 'Kak Ludi' },
  { image: '/images/activity1.png', title: 'Kegiatan Pramuka 5' },
  { image: '/images/activity2.png', title: 'Kegiatan Pramuka 6' },
  { image: '/images/pramuka-beraksi.jpg', title: 'Kegiatan Pramuka 7' },
  { image: '/images/activity1.png', title: 'Kegiatan Pramuka 8' },
];

const driftWallItems = Array.from({ length: 15 }, (_, i) => activityPhotos[i % activityPhotos.length]);

export default function RegisterPage() {
  return (
    <div className="h-screen flex flex-col lg:flex-row bg-zinc-50 overflow-hidden">

      {/* Left Column - Form (scrollable vertically only) */}
      <div className="w-full lg:w-2/5 h-full overflow-y-auto overflow-x-hidden flex justify-center px-4 py-6 sm:px-8 lg:px-12 relative">
        {/* Background aesthetics */}
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/10 rounded-full blur-3xl -z-10 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-pramuka-brown/5 rounded-full blur-3xl -z-10 pointer-events-none"></div>

        <div className="w-full max-w-sm px-8 py-8 relative z-10 my-auto self-start mt-10 mb-10">

          {/* Header & Logo */}
          <div className="text-center mb-5">
            <Link href="/" className="inline-block hover:scale-105 transition-transform">
              <div className="w-14 h-14 mx-auto flex items-center justify-center mb-3">
                <Image src="/icons/logo.png" alt="Logo Kwarcab" width={30} height={30} className="object-contain" />
              </div>
            </Link>
            <h2 className="text-2xl font-extrabold text-pramuka-brown-dark">Buat Akun Baru</h2>
            <p className="mt-1 text-xs text-gray-500">Bergabunglah dengan portal anggota Pramuka KBB</p>
          </div>

          {/* Form */}
          <form className="space-y-3" action="#" method="POST">
            <div>
              <label htmlFor="full-name" className="sr-only">Nama Lengkap</label>
              <input
                id="full-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                className="appearance-none block w-full px-4 py-2.5 border border-zinc-200 placeholder-gray-400 text-gray-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary text-sm bg-white/50 focus:bg-white transition-colors"
                placeholder="Nama Lengkap"
              />
            </div>
            <div>
              <label htmlFor="email-address" className="sr-only">Alamat Email</label>
              <input
                id="email-address"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="appearance-none block w-full px-4 py-2.5 border border-zinc-200 placeholder-gray-400 text-gray-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary text-sm bg-white/50 focus:bg-white transition-colors"
                placeholder="Alamat Email"
              />
            </div>
            <div>
              <label htmlFor="password" className="sr-only">Kata Sandi</label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="new-password"
                required
                className="appearance-none block w-full px-4 py-2.5 border border-zinc-200 placeholder-gray-400 text-gray-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary text-sm bg-white/50 focus:bg-white transition-colors"
                placeholder="Kata Sandi"
              />
            </div>
            <div>
              <label htmlFor="password-confirm" className="sr-only">Konfirmasi Kata Sandi</label>
              <input
                id="password-confirm"
                name="password-confirm"
                type="password"
                autoComplete="new-password"
                required
                className="appearance-none block w-full px-4 py-2.5 border border-zinc-200 placeholder-gray-400 text-gray-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary text-sm bg-white/50 focus:bg-white transition-colors"
                placeholder="Konfirmasi Kata Sandi"
              />
            </div>

            <div className="flex items-center pt-1">
              <input
                id="terms"
                name="terms"
                type="checkbox"
                required
                className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
              />
              <label htmlFor="terms" className="ml-2 text-sm text-gray-700">
                Saya setuju dengan <a href="#" className="font-semibold text-primary hover:text-primary-dark">Syarat & Ketentuan</a>
              </label>
            </div>
            <button
              type="submit"
              className="w-full flex justify-center py-2.5 px-4 border border-transparent text-xs md:text-sm font-bold rounded-xl text-pramuka-brown-dark bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-primary shadow-md hover:shadow-lg transition-all"
            >
              Daftar
            </button>

            {/* Divider */}
            <div className="flex items-center pt-1">
              <div className="flex-1 border-t border-gray-200"></div>
              <span className="px-3 text-xs text-gray-400 font-medium uppercase tracking-wider">Atau</span>
              <div className="flex-1 border-t border-gray-200"></div>
            </div>

            {/* Social Login */}
            <div className="space-y-2">
              <button className="w-full flex justify-center items-center gap-3 py-2.5 px-4 border border-zinc-200 rounded-xl bg-white text-xs md:text-sm font-semibold text-gray-700 hover:bg-zinc-50 focus:outline-none focus:ring-2 focus:ring-primary transition-all">
                <FaGoogle className="text-red-500 text-base" />
                <span>Daftar dengan Google</span>
              </button>
              <button className="w-full flex justify-center items-center gap-3 py-2.5 px-4 border border-zinc-200 rounded-xl bg-[#1877F2] text-xs md:text-sm font-semibold text-white hover:bg-[#166FE5] focus:outline-none focus:ring-2 focus:ring-[#1877F2] transition-all">
                <FaFacebookF className="text-base" />
                <span>Daftar dengan Facebook</span>
              </button>
            </div>

          </form>

          <p className="mt-5 text-center text-xs md:text-sm text-gray-600">
            Sudah punya akun?{' '}
            <Link href="/login" className="font-bold text-primary hover:text-primary-dark transition-colors">
              Masuk di sini
            </Link>
          </p>
        </div>
      </div>

      {/* Right Column - DriftWall */}
      <div className="hidden lg:flex lg:w-3/5 relative bg-[#120F17] overflow-hidden border-l border-white/10">
        <div className="absolute inset-0 z-10 bg-gradient-to-l from-transparent to-[#120F17]/10 pointer-events-none"></div>
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#120F17]/40 to-transparent pointer-events-none"></div>
        <div className="absolute inset-0 z-10 bg-gradient-to-b from-[#120F17]/40 to-transparent pointer-events-none"></div>
        <div className="w-full h-full">
          <DriftWall items={driftWallItems} overlayColor="transparent" dim={1.0} direction="up" speed={2.0} />
        </div>
      </div>

      {/* Back to Home floating link */}
      <div className="absolute top-5 left-5 z-20">
        <Link href="/" className="flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-pramuka-brown-dark transition-colors bg-white/70 px-4 py-2 rounded-full backdrop-blur-md shadow-sm">
          <span>&larr;</span> Kembali
        </Link>
      </div>
    </div>
  );
}
