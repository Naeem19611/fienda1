"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Footer from '../components/Footer';
import Newsletter from '../components/Newsletter';
import Navbar from '../components/Navbar';

// Playfair Display ফন্ট ইম্পোর্ট
import { Playfair_Display } from 'next/font/google'; 
import { 
  FiSearch, 
  FiUser, 
  FiHeart, 
  FiShoppingCart, 
  FiChevronDown, 
  FiMenu,
  FiX 
} from 'react-icons/fi';
import { FaFacebookF, FaInstagram, FaYoutube } from 'react-icons/fa';
import { RiTwitterXFill } from 'react-icons/ri';

// ফন্ট কনফিগারেশন
const playfair = Playfair_Display({ 
  subsets: ['latin'],
  display: 'swap',
});

const LostPasswordPage = () => {
  // মেনু এবং ড্রপডাউন স্টেট
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState("");

  const toggleDropdown = (name: string) => {
  setOpenDropdown(openDropdown === name ? "" : name);
};

  return (
    <div className={`${playfair.className} w-full bg-[#fdfaf5] min-h-screen relative overflow-x-hidden`}>
      
      {/* --- MOBILE HAMBURGER MENU OVERLAY --- */}
      <div 
        className={`fixed inset-0 z-[100] transition-all duration-300 md:hidden ${
          isMenuOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div className="absolute inset-0 bg-black/20" onClick={() => setIsMenuOpen(false)}></div>
        
        <div className={`relative w-[280px] h-full bg-[#d3cec4] shadow-xl transition-transform duration-300 ease-in-out ${
          isMenuOpen ? "translate-x-0" : "-translate-x-full"
        } p-6 overflow-y-auto`}>
          
          <div className="flex justify-between items-center mb-6">
            <Image src="/findea1.png" alt="Logo" width={90} height={30} className="object-contain" />
            <FiX size={24} className="text-gray-700 cursor-pointer" onClick={() => setIsMenuOpen(false)} />
          </div>

          <div className="relative mb-8">
            <input 
              type="text" 
              placeholder="Type here..." 
              className="w-full bg-white py-2 px-4 pr-10 text-sm focus:outline-none rounded-none italic border-none"
            />
            <FiSearch className="absolute right-3 top-2.5 text-gray-400" size={18} />
          </div>

          <nav className="flex flex-col gap-5 text-gray-800 tracking-widest text-[14px] uppercase">
            <Link href="/" onClick={() => setIsMenuOpen(false)}>HOME</Link>
            <Link href="/about" onClick={() => setIsMenuOpen(false)}>ABOUT</Link>
            
            {/* PRODUCTS */}
            <div>
              <button onClick={() => toggleDropdown('products')} className="w-full flex justify-between items-center uppercase">
                PRODUCTS <FiChevronDown className={openDropdown === 'products' ? 'rotate-180' : ''} />
              </button>
              {openDropdown === 'products' && (
                <ul className="pl-5 mt-3 space-y-3 text-[13px] italic text-gray-700 normal-case">
                  <li><Link href="#">Featured</Link></li>
                  <li><Link href="#">New Arrivals</Link></li>
                  <li><Link href="#">Best Sellers</Link></li>
                  <li><Link href="#">Collection</Link></li>
                </ul>
              )}
            </div>
            
            {/* REGISTRIES */}
            <div>
              <button onClick={() => toggleDropdown('registries')} className="w-full flex justify-between items-center uppercase">
                REGISTRIES <FiChevronDown className={openDropdown === 'registries' ? 'rotate-180' : ''} />
              </button>
              {openDropdown === 'registries' && (
                <ul className="pl-5 mt-3 space-y-3 text-[13px] italic text-gray-700 normal-case">
                  <li><Link href="#">Wedding Registry</Link></li>
                  <li><Link href="#">Baby Registry</Link></li>
                  <li><Link href="#">Find a Registry</Link></li>
                </ul>
              )}
            </div>

            {/* SERVICES */}
            <div>
              <button onClick={() => toggleDropdown('services')} className="w-full flex justify-between items-center uppercase">
                SERVICES <FiChevronDown className={openDropdown === 'services' ? 'rotate-180' : ''} />
              </button>
              {openDropdown === 'services' && (
                <ul className="pl-5 mt-3 space-y-3 text-[13px] italic text-gray-700 normal-case">
                  <li><Link href="#">Wedding Services</Link></li>
                  <li><Link href="#">Baby & Family</Link></li>
                  <li><Link href="#">Home & Lifestyle</Link></li>
                  <li><Link href="#">Wellness & Beauty</Link></li>
                  <li><Link href="#">Photography</Link></li>
                </ul>
              )}
            </div>

            <Link href="/boutiques" onClick={() => setIsMenuOpen(false)}>BOUTIQUES</Link>
            <Link href="/signup" onClick={() => setIsMenuOpen(false)} className="mt-2">Sign Up</Link>
          </nav>
        </div>
      </div>

      {/* --- 1. TOP BAR (Web Only) --- */}
      <div className="hidden md:flex bg-white border-b border-gray-100 py-2 px-12 justify-between items-center text-[10px] tracking-[0.15em] uppercase text-gray-500">
        <div className="flex-1"></div>
        <div className="flex-2 text-center font-medium">Livraison gratuite pour toute commande de plus de 250 $</div>
        <div className="flex-1 flex justify-end gap-4">
          <FaFacebookF className="cursor-pointer hover:text-black transition-colors" />
          <FaInstagram className="cursor-pointer hover:text-black transition-colors" />
          <RiTwitterXFill className="cursor-pointer hover:text-black transition-colors" />
          <FaYoutube className="cursor-pointer hover:text-black transition-colors" />
        </div>
      </div>

      {/* --- 2. MAIN LOGO SECTION --- */}
      <div className="bg-white px-4 md:px-12 py-4 md:py-5 flex items-center justify-between sticky top-0 z-50 shadow-sm md:shadow-none">
        <div className="w-1/4">
          <FiMenu size={24} className="md:hidden text-gray-700 cursor-pointer" onClick={() => setIsMenuOpen(true)} />
          <FiSearch size={20} className="hidden md:block text-gray-600 cursor-pointer hover:text-black" />
        </div>

        <div className="w-2/4 flex justify-center">
          <Image src="/findea1.png" alt="FINDEA Logo" width={110} height={35} className="object-contain md:w-[140px]" priority />
        </div>

        <div className="w-1/4 flex justify-end gap-4 items-center">
          <FiSearch size={22} className="md:hidden text-gray-700 cursor-pointer" />
          <FiUser size={20} className="hidden md:block text-gray-600 cursor-pointer hover:text-black" />
          <FiHeart size={20} className="hidden md:block text-gray-600 cursor-pointer hover:text-black" />
          <FiShoppingCart size={22} className="text-gray-700 md:text-gray-600 cursor-pointer hover:text-black" />
        </div>
      </div>

      <Navbar />

      {/* --- 4. TRAPEZOID SECTION --- */}
      <section className="relative w-full flex justify-center mb-2">
        <div className="absolute inset-0 flex justify-center items-start pointer-events-none">
          <div 
            className="bg-[#e2ddd3] w-[85%] md:w-[45%] h-20 md:h-28"
            style={{ clipPath: 'polygon(10% 0%, 90% 0%, 82% 100%, 18% 100%)' }}
          ></div>
        </div>

        <div className="relative z-10 w-full max-w-7xl px-6 md:px-12 flex items-center justify-center h-20 md:h-28">
          <div className="absolute left-1/2 -translate-x-1/2 text-[#1a1a1a] flex flex-col items-center gap-1">
            <Link href="/fr" className="text-xs md:hidden text-neutral-500 hover:text-[#1a1a1a] transition-colors">
              Accueil ❯
            </Link>
            <h1 className="text-md md:text-xl font-bold tracking-[0.1em] md:tracking-[0.15em] uppercase text-center leading-tight">
              Suivre la commande
            </h1>
          </div>

          <div className="ml-auto hidden md:block">
            <button 
              onClick={() => window.history.back()} 
              className="flex items-center gap-1.5 text-sm font-medium text-[#1a1a1a] hover:opacity-70 transition-all"
            >
              <span className="text-[10px]">❮</span> Retour à la page précédente
            </button>
          </div>
        </div>
      </section>

      {/* --- 5. LOST PASSWORD MAIN CONTENT --- */}
      <main className="max-w-4xl mx-auto px-6 py-12 md:py-20 flex flex-col items-center">
        <div className="max-w-2xl text-center mb-10 md:mb-12">
          <p className="text-[#666] md:text-[#85827B] text-[14px] md:text-[16px] leading-[1.8] font-medium">
            Mot de passe oublié ? Veuillez saisir votre identifiant ou votre adresse e-mail. Vous recevrez par e-mail un lien pour créer un nouveau mot de passe.
          </p>
        </div>

        <form className="w-full max-w-[420px] space-y-6 md:space-y-7">
          <div className="space-y-3">
            <label className="block text-[15px] md:text-[13px] font-bold text-black tracking-wide">
              Identifiant ou adresse e-mail *
            </label>
            <input 
              type="text" 
              className="w-full bg-[#e5e1da] border border-[#cfcbc4] py-4 px-5 focus:outline-none focus:border-gray-500 transition-all text-gray-800"
            />
          </div>
          <div className="pt-2">
            <button 
              type="submit"
              className="w-full bg-[#f2e6cf] hover:bg-[#e9dab9] text-black font-bold py-4 text-[16px] md:text-[17px] tracking-[0.08em] transition-all border border-[#d3c7ad] shadow-sm"
            >
              Réinitialiser le mot de passe
            </button>
          </div>
        </form>
      </main>

      
          <Newsletter />
      <Footer />
    </div>
  );
};

export default LostPasswordPage;
