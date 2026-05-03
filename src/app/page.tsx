"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsMenuOpen(false);
      setIsClosing(false);
    }, 300);
  };

  return (
    <>
      {/* TopAppBar */}
      <header className="bg-surface-container-lowest text-[#1BAA56] font-semibold text-lg docked full-width top-0 sticky z-40 border-b border-surface-variant shadow-[0_2px_4px_rgba(0,0,0,0.02)] flex justify-between items-center px-4 py-3 w-full">
        <div className="text-xl font-bold text-[#1BAA56] tracking-tight">Kontrak.in</div>
        <button onClick={() => setIsMenuOpen(true)} className="text-tertiary hover:bg-surface-container-low transition-all duration-200 active:opacity-70 p-2 rounded-full flex items-center justify-center relative">
          <span className="material-symbols-outlined">menu</span>
        </button>
      </header>

      {/* Drawer Overlay */}
      {isMenuOpen && (
        <div className={`fixed inset-0 z-[100] flex bg-black/60 transition-opacity duration-300 ${isClosing ? 'opacity-0' : 'opacity-100'}`}>
          {/* Empty area to click and close */}
          <div className="flex-1" onClick={handleClose}></div>
          {/* Drawer Menu */}
          <div className={`w-[85%] max-w-sm h-full bg-white flex flex-col overflow-y-auto shadow-2xl ${isClosing ? 'animate-slide-out-right' : 'animate-slide-in-right'}`}>
            <div className="flex justify-end p-4 border-b border-gray-100">
              <button onClick={handleClose} className="p-2 bg-gray-100 rounded-lg text-gray-500 hover:bg-gray-100">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto pb-6">
              <div className="flex flex-col py-2">
                {[
                  { icon: "bed", text: "Kos" },
                  { icon: "hotel_class", text: "Kos Singgahsini & Apik", color: "text-purple-600" },
                  { icon: "verified", text: "Kos Andalan", color: "text-orange-400" },
                  { icon: "apartment", text: "Apartemen" },
                  { icon: "storefront", text: "Jual-Beli Properti" }
                ].map((item, idx) => (
                  <button key={idx} className="flex items-center justify-between px-6 py-4 hover:bg-gray-50 active:bg-gray-100 transition-colors">
                    <div className="flex items-center gap-4">
                      <span className={`material-symbols-outlined ${item.color || 'text-gray-600'}`}>{item.icon}</span>
                      <span className="font-semibold text-gray-800 text-[15px]">{item.text}</span>
                    </div>
                    <span className="material-symbols-outlined text-gray-400">chevron_right</span>
                  </button>
                ))}
              </div>
              
              <div className="h-[1px] bg-gray-100 mx-6 my-2"></div>
              
              <button className="w-full flex items-center justify-between px-6 py-4 hover:bg-gray-50 active:bg-gray-100 transition-colors">
                <div className="flex items-center gap-4">
                  <span className="material-symbols-outlined text-gray-600">trending_up</span>
                  <span className="font-semibold text-gray-800 text-[15px]">Promosikan Iklan Anda</span>
                </div>
              </button>
              
              <div className="h-[1px] bg-gray-100 mx-6 my-2"></div>
              
              <div className="flex flex-col py-2">
                {["Download Aplikasi", "Pusat Bantuan", "Blog Mamikos", "Syarat dan Ketentuan", "Kebijakan Privasi"].map((text, idx) => (
                  <button key={idx} className="w-full text-left px-6 py-3 text-[14px] text-gray-600 hover:bg-gray-50 transition-colors">
                    {text}
                  </button>
                ))}
              </div>
              
              <div className="px-6 mt-6 flex flex-col gap-3">
                <Link href="/login" className="w-full py-3 bg-[#1BAA56] text-white font-semibold text-[15px] rounded-lg hover:bg-[#158f48] transition-colors shadow-sm text-center">
                  Masuk Sebagai Pemilik
                </Link>
                <Link href="/login" className="w-full py-3 bg-white border border-[#1BAA56] text-[#1BAA56] font-semibold text-[15px] rounded-lg hover:bg-green-50 transition-colors text-center">
                  Masuk Sebagai Pencari
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      <main className="flex-1 pb-24 overflow-x-hidden">
        {/* Hero Search Section */}
        <section className="px-margin-mobile pt-unit pb-gutter relative">
          <div className="absolute inset-0 bg-surface-container-lowest -z-10 h-32 rounded-b-3xl shadow-[0_4px_20px_rgba(0,0,0,0.02)]"></div>
          <div className="mt-4 mb-6">
            <h1 className="font-headline-md text-[24px] font-semibold text-on-surface mb-1">
              Temukan tempat yang sempurna untukmu
            </h1>
            <p className="font-body-md text-on-surface-variant">Jelajahi ribuan Kontrakan</p>
          </div>

          {/* Search Bar */}
          <div className="bg-surface-container-lowest rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.08)] p-4 flex flex-col gap-4 border border-surface-variant/50 relative z-10">
            <div className="flex items-center gap-3 border-b border-surface-variant pb-3">
              <span className="material-symbols-outlined text-tertiary">search</span>
              <input
                className="bg-transparent border-none outline-none w-full font-body-md text-on-surface placeholder:text-tertiary focus:ring-0 p-0"
                placeholder="Kamu ingin cari kontrakan dimana?"
                type="text"
              />
            </div>
            <div className="flex gap-2 w-full">
              <button className="flex-1 flex items-center justify-center gap-2 bg-surface-container-low py-2 px-3 rounded-lg font-label-sm text-on-surface-variant border border-surface-variant/50 hover:bg-surface-container transition-colors w-full">
                <span className="material-symbols-outlined text-[18px]">tune</span>
                Filters
              </button>
            </div>
            <button className="w-full bg-primary-container text-on-primary py-3 rounded-lg font-label-md hover:opacity-90 active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-[0_4px_12px_rgba(27,170,86,0.2)]">
              Cari Kontrakan
            </button>
          </div>
        </section>

        {/* Categories Grid */}
        <section className="px-margin-mobile py-unit mb-2">
          <div className="grid grid-cols-3 gap-3">
            {[
              { icon: "apartment", label: "Apartment" },
              { icon: "home", label: "House" },
              { icon: "bed", label: "Kost" },
              { icon: "groups", label: "Coliving" },
              { icon: "domain", label: "Office" },
            ].map((cat, i) => (
              <button
                key={i}
                className="bg-surface-container-lowest rounded-xl p-3 flex flex-col items-center justify-center gap-2 shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-surface-variant/50 hover:bg-surface-container-low transition-colors active:scale-95"
              >
                <div className="w-10 h-10 rounded-full bg-[#1BAA56]/10 flex items-center justify-center text-[#1BAA56]">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: '"FILL" 1' }}>
                    {cat.icon}
                  </span>
                </div>
                <span className="font-label-sm text-on-surface">{cat.label}</span>
              </button>
            ))}
            <button className="bg-surface-container-lowest rounded-xl p-3 flex flex-col items-center justify-center gap-2 shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-surface-variant/50 hover:bg-surface-container-low transition-colors active:scale-95">
              <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-tertiary">
                <span className="material-symbols-outlined">grid_view</span>
              </div>
              <span className="font-label-sm text-on-surface">More</span>
            </button>
          </div>
        </section>

        {/* Promotional Banner */}
        <section className="px-margin-mobile py-unit mb-6">
          <div className="bg-primary-container text-on-primary rounded-xl p-5 flex justify-between items-center relative overflow-hidden shadow-[0_4px_12px_rgba(27,170,86,0.2)]">
            {/* Decorative elements */}
            <div className="absolute -right-6 -top-6 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
            <div className="absolute -left-6 -bottom-6 w-24 h-24 bg-white/10 rounded-full blur-xl"></div>
            <div className="relative z-10 max-w-[65%]">
              <h3 className="font-label-md text-[16px] font-bold mb-1 leading-snug">
                Temukan kamar terbaik Anda dengan diskon spesial!
              </h3>
            </div>
            <button className="relative z-10 bg-white text-primary-container font-label-md px-4 py-2 rounded-lg hover:bg-surface-container-lowest active:scale-95 transition-all shadow-sm whitespace-nowrap">
              Klaim Sekarang
            </button>
          </div>
        </section>

        {/* Popular Areas Section */}
        <section className="py-unit mb-4">
          <div className="px-margin-mobile flex justify-between items-center mb-4">
            <h2 className="font-headline-md text-[20px] font-semibold text-on-surface">Kontrakan berdasarkan Daerah</h2>
            <a className="font-label-md text-primary-container hover:underline whitespace-nowrap shrink-0 ml-4" href="#">
              Lihat Semua
            </a>
          </div>
          <div className="flex overflow-x-auto hide-scrollbar gap-4 px-margin-mobile pb-2">
            {[
              {
                name: "Kab. Bekasi",
                img: "https://assets.pikiran-rakyat.com/crop/0x0:0x0/750x500/photo/2021/02/01/832515200.jpg",
              },
              {
                name: "Karawang",
                img: "https://img.freepik.com/vektor-premium/lambang-kabupaten-karawang_1034200-123.jpg",
              },
              {
                name: "Bandung",
                img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJtIVPDr6cOUHNOja2es5wuy5d3um3osNueA&s",
              },
              {
                name: "Subang",
                img: "https://pbs.twimg.com/profile_images/1042739900842336257/O31BUZ4-_400x400.jpg",
              },
              {
                name: "Malang",
                img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDBJLPvzp2NhBYzz99ZHCbWtNQD9Rp3PWcgZUgX7VhBS09qUi5dbtsGGylhYeJAMowzLYKARwZ4Ijt5H534ka0qfwbiLPiyg0xZvt92eMltCG7qXyYmW4dFoF_YTOUEym-wm1CS9l4Z6Kv3LonIhkVN8_kEBfFQXOVPtM-LnJQfI7F3e5BUFu8H3OzghIHPhzXUcHRvlJjyv2vVrkzWY60TtRdiLZwD47U6S9Y0fQdpQv-URMF26B4pkHfvpu3q8yLFXT2h1X4-JGI2",
              },
            ].map((area, i) => (
              <div key={i} className="flex flex-col items-center gap-2 min-w-[80px] shrink-0">
                <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-surface-variant shadow-sm relative">
                  {/* Using standard img for quick prototype without external domains config */}
                  <img alt={area.name} className="w-full h-full object-cover" src={area.img} />
                </div>
                <span className="font-label-sm text-center">{area.name}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Rentals Near Campus Section */}
        <section className="py-unit mb-4">
          <div className="px-margin-mobile flex justify-between items-center mb-4">
            <h2 className="font-headline-md text-[20px] font-semibold text-on-surface">Kontrakan Sekitar Kampus</h2>
            <a className="font-label-md text-primary-container hover:underline whitespace-nowrap shrink-0 ml-4" href="#">
              Lihat Semua
            </a>
          </div>
          <div className="flex overflow-x-auto hide-scrollbar gap-4 px-margin-mobile pb-6">
            {[
              {
                name: "UPB",
                img: "https://scontent.fcgk38-1.fna.fbcdn.net/v/t1.6435-9/83677535_2782283781851071_8617579368044036096_n.jpg?_nc_cat=108&ccb=1-7&_nc_sid=53a332&_nc_ohc=doEq61_UQqoQ7kNvwGLGlgD&_nc_oc=AdoofKbab9zeVJxff8VJqsRhv457oYa1rvgjt4D_oD27EfdmlQ4IUWaAEUOP5ih0aFmIGql0dVnVM75a1VCIrQ9C&_nc_zt=23&_nc_ht=scontent.fcgk38-1.fna&_nc_gid=YahYNL-IGOTHrqlvNW6u-g&_nc_ss=7b289&oh=00_Af7GCdoAVmiv2a55M1TvxLloe254_3HFS7jalJyMYVDOSQ&oe=6A1F0C72",
              },
              {
                name: "ITB",
                img: "https://iconlogovector.com/uploads/images/2024/01/lg-6593b6a77e3c9-institut-teknologi-bandung.webp",
              },
              {
                name: "UGM",
                img: "https://lpkm.psikologi.ugm.ac.id/wp-content/uploads/2016/05/cropped-logo-ugm.png",
              },
              {
                name: "BINUS",
                img: "https://iconlogovector.com/uploads/images/2024/02/lg-65d603bd69aab-Binus-University-Bina-Nusanta.webp",
              },
              {
                name: "UNPAD",
                img: "https://www.unpad.ac.id/wp-content/uploads/2018/04/logo-unpad1.png",
              },
            ].map((campus, i) => (
              <div key={i} className="flex flex-col items-center gap-2 min-w-[70px] shrink-0">
                <div className="w-16 h-16 rounded-2xl overflow-hidden bg-white border border-surface-variant shadow-sm p-2 flex items-center justify-center">
                  <img alt={campus.name} className="w-full h-full object-contain" src={campus.img} />
                </div>
                <span className="font-label-sm text-center">{campus.name}</span>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* BottomNavBar */}
      <nav className="bg-white/95 backdrop-blur-md text-[#1BAA56] font-medium fixed bottom-0 left-0 w-full z-50 rounded-t-xl border-t border-gray-100 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] flex justify-around items-center px-2 py-3 pb-safe md:hidden">
        {[
          { icon: "home", label: "Home", active: true },
          { icon: "search", label: "Search", active: false },
          { icon: "favorite", label: "Wishlist", active: false },
          { icon: "chat", label: "Chat", active: false, badge: true },
          { icon: "person", label: "Profile", active: false },
        ].map((item, i) => (
          <button
            key={i}
            className={`flex flex-col items-center justify-center transition-all duration-150 active:scale-95 gap-1 w-16 ${
              item.active ? "text-[#1BAA56] font-bold" : "text-gray-400 hover:text-[#1BAA56]"
            }`}
          >
            <div className="relative">
              <span
                className="material-symbols-outlined"
                style={item.active ? { fontVariationSettings: '"FILL" 1' } : undefined}
              >
                {item.icon}
              </span>
              {item.badge && (
                <span className="absolute top-0 right-[-2px] w-2 h-2 bg-error rounded-full"></span>
              )}
            </div>
            <span className="text-[11px]">{item.label}</span>
          </button>
        ))}
      </nav>
    </>
  );
}
