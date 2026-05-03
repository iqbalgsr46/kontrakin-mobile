"use client";

import Link from "next/link";

export default function LoginPage() {
  return (
    <main className="min-h-screen flex flex-col sm:max-w-md sm:mx-auto relative overflow-hidden bg-surface-container-lowest">
      {/* Decorative Top Image Header */}
      <div className="h-48 w-full relative bg-surface-container overflow-hidden">
        <img
          alt="Modern apartment interior"
          className="w-full h-full object-cover"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCi5-DbgfZVHmLFb5aAxZXaHAnLCDbXszwmqTvvz-ObjeZ3hrpTOUBSc0GAgVZQr1C2F2U5YhTpdVKi4wKcbhOyLoXpO8hcNnpcbRTCtqFKL20Z6YNGe4wm-ta6MziUIpi5b61KcZhlhSQTiX-_j0GVFMnwi1438Lnv5hUtWKZRC0oMiXVdSdGcq65mkhIOMn83rrcq0Yq9O4_sVF_RTvCmhS-uUN4dCf-c6su0vOgsRtxniB3B1giT5KnjLVoAZohTSbcwpxN-ZS30"
        />
        {/* Gradient Overlay for smooth transition */}
        <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest to-transparent h-full w-full"></div>
      </div>

      <div className="flex-1 px-6 -mt-10 relative z-10 flex flex-col">
        {/* Brand & Greeting */}
        <div className="mb-8 bg-surface-container-lowest rounded-xl p-4 shadow-[0_4px_20px_rgba(0,0,0,0.05)] border border-surface-container-low flex flex-col items-center">
          <Link href="/" className="flex items-center justify-center text-primary-container mb-2">
            <span className="material-symbols-outlined text-[32px]" style={{ fontVariationSettings: '"FILL" 1' }}>
              location_on
            </span>
            <span className="font-headline-md text-[24px] font-bold tracking-tight ml-1">Kontrak.in</span>
          </Link>
          <h1 className="font-headline-lg text-[32px] font-bold text-on-surface text-center">Selamat Datang Kembali</h1>
          <p className="font-body-md text-tertiary text-center mt-1">Silahkan masukan detail Anda untuk masuk</p>
        </div>

        {/* Form */}
        <form className="flex flex-col flex-1">
          {/* Email Input */}
          <div className="mb-4">
            <label className="block font-label-md text-on-surface-variant mb-2" htmlFor="email">
              Alamat Email
            </label>
            <div className="relative flex items-center">
              <span className="material-symbols-outlined absolute left-3 text-outline pointer-events-none text-gray-400">mail</span>
              <input
                className="w-full pl-11 pr-4 py-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface font-body-md focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-all placeholder:text-tertiary shadow-sm"
                id="email"
                placeholder="Masukan email Anda"
                type="email"
              />
            </div>
          </div>

          {/* Password Input */}
          <div className="mb-5">
            <label className="block font-label-md text-on-surface-variant mb-2" htmlFor="password">
              Kata Sandi
            </label>
            <div className="relative flex items-center">
              <span className="material-symbols-outlined absolute left-3 text-outline pointer-events-none text-gray-400">lock</span>
              <input
                className="w-full pl-11 pr-4 py-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface font-body-md focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-all placeholder:text-tertiary shadow-sm"
                id="password"
                placeholder="Enter your password"
                type="password"
              />
            </div>
          </div>

          {/* Options Row */}
          <div className="flex items-center justify-between mb-8">
            <label className="flex items-center gap-2 cursor-pointer group">
              <input
                className="rounded border-outline-variant text-primary-container focus:ring-primary-container w-4 h-4 transition-colors cursor-pointer"
                type="checkbox"
              />
              <span className="font-label-sm text-on-surface-variant group-hover:text-on-surface transition-colors">
                Ingat saya
              </span>
            </label>
            <a className="font-label-sm text-primary-container hover:text-primary transition-colors hover:underline" href="#">
              Lupa kata sandi?
            </a>
          </div>

          {/* Primary Submit Button */}
          <button
            className="w-full py-3.5 rounded-lg bg-primary-container text-on-primary font-label-md shadow-[0_4px_20px_rgba(27,170,86,0.2)] hover:bg-primary hover:shadow-[0_4px_20px_rgba(0,109,51,0.2)] hover:-translate-y-px transition-all active:translate-y-0 active:shadow-sm flex justify-center items-center"
            type="button"
          >
            Sign in
          </button>

          {/* Divider */}
          <div className="relative flex py-8 items-center">
            <div className="flex-grow border-t border-surface-dim"></div>
            <span className="flex-shrink-0 mx-4 font-label-sm text-tertiary uppercase tracking-wider">
              Atau lanjutkan Dengan
            </span>
            <div className="flex-grow border-t border-surface-dim"></div>
          </div>

          {/* Social Logins */}
          <div className="flex gap-4 mb-auto">
            <button
              className="flex-1 flex items-center justify-center gap-2 py-2.5 border border-outline-variant rounded-lg bg-surface-container-lowest hover:bg-surface-container-low transition-colors shadow-sm"
              type="button"
            >
              <span className="material-symbols-outlined text-on-surface" style={{ fontVariationSettings: '"FILL" 1' }}>
                language
              </span>
              <span className="font-label-md text-on-surface">Google</span>
            </button>
            <button
              className="flex-1 flex items-center justify-center gap-2 py-2.5 border border-outline-variant rounded-lg bg-surface-container-lowest hover:bg-surface-container-low transition-colors shadow-sm"
              type="button"
            >
              <span className="material-symbols-outlined text-[#1877F2]" style={{ fontVariationSettings: '"FILL" 1' }}>
                public
              </span>
              <span className="font-label-md text-on-surface">Facebook</span>
            </button>
          </div>

          {/* Register Link */}
          <div className="mt-8 mb-8 text-center">
            <p className="font-body-md text-on-surface-variant">
              Belum punya akun? <span className="text-primary-container font-semibold cursor-pointer">Daftar sekarang!</span>
            </p>
          </div>
        </form>
      </div>
    </main>
  );
}
