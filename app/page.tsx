"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, ChevronRight, Heart } from "lucide-react";

export default function FindeaWelcomePage() {
  const [loading, setLoading] = useState(true);

  // 3 second loading effect
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans overflow-hidden">
      <AnimatePresence>
        {loading ? (
          /* --- LOADING SECTION --- */
          <motion.div
            key="loader"
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white"
          >
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 10, -10, 0],
              }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="mb-4"
            >
              <ShoppingBag size={64} className="text-orange-500" />
            </motion.div>
            <h1 className="text-3xl font-bold tracking-tighter animate-pulse">
              FINDEA<span className="text-orange-600">.</span>
            </h1>
            <div className="mt-4 w-48 h-1 bg-gray-100 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 2.5, ease: "easeInOut" }}
                className="h-full bg-gradient-to-r from-yellow-400 to-orange-600"
              />
            </div>
          </motion.div>
        ) : (
          /* --- MAIN CONTENT --- */
          <motion.main
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Navbar */}
            <nav className="flex items-center justify-between px-6 py-6 md:px-12">
              <div className="text-2xl font-black tracking-tighter">
                FINDEA<span className="text-orange-600">.</span>
              </div>
              <div className="hidden md:flex space-x-8 font-medium">
                <a href="#" className="hover:text-orange-600 transition">Shop</a>
                <a href="#" className="hover:text-orange-600 transition">Collection</a>
                <a href="#" className="hover:text-orange-600 transition">About</a>
              </div>
              <button className="bg-slate-900 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-orange-600 transition shadow-md">
                Sign In
              </button>
            </nav>

            {/* Hero Section */}
            <div className="max-w-7xl mx-auto px-6 pt-12 pb-24 md:pt-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest text-orange-700 uppercase bg-orange-100 rounded-full">
                  New Collection 2026
                </span>
                <h2 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
                  Style That <br /> 
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-orange-600">Finds You.</span>
                </h2>
                <p className="text-gray-600 text-lg mb-10 max-w-md">
                  Discover the latest trends in multi-vendor fashion and lifestyle products. 
                  Your perfect look is just one click away.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="flex items-center justify-center space-x-2 bg-gradient-to-r from-yellow-500 to-orange-600 text-white px-8 py-4 rounded-xl font-bold hover:shadow-lg hover:shadow-orange-200 transition transform hover:scale-105">
                    <span>Shop Now</span>
                    <ChevronRight size={20} />
                  </button>
                  <button className="px-8 py-4 rounded-xl border border-gray-200 font-bold hover:bg-orange-50 transition">
                    View Catalog
                  </button>
                </div>
              </motion.div>

              {/* Visual Element (Glassmorphism card) */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="relative"
              >
                {/* Background Gradient Circle */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-yellow-200 rounded-full blur-3xl opacity-50"></div>
                
                <div className="relative aspect-square bg-gradient-to-tr from-yellow-50 to-orange-50 rounded-[40px] flex items-center justify-center overflow-hidden shadow-2xl border border-white">
                  <motion.div 
                    animate={{ y: [0, -15, 0] }}
                    transition={{ repeat: Infinity, duration: 4 }}
                    className="p-8 bg-white/70 backdrop-blur-md border border-white/30 rounded-2xl shadow-xl w-64 text-center"
                  >
                    <div className="w-full h-40 bg-gradient-to-br from-yellow-100 to-orange-100 rounded-lg mb-4 animate-pulse"></div>
                    <p className="font-bold">Findea Premium Jacket</p>
                    <p className="text-orange-600 font-black mt-1">$129.00</p>
                  </motion.div>
                </div>
                
                {/* Decorative Element */}
                <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-lg border border-gray-100 flex items-center space-x-3">
                   <div className="bg-orange-100 p-2 rounded-full">
                     <Heart size={20} className="text-orange-500 fill-current" />
                   </div>
                   <div>
                     <p className="text-xs text-gray-500">Popular</p>
                     <p className="font-bold text-sm">2k+ Likes</p>
                   </div>
                </div>
              </motion.div>
            </div>

            {/* Footer Mini */}
            <footer className="border-t border-gray-100 py-10 text-center">
              <p className="text-sm text-gray-500 flex items-center justify-center">
                Built for Findea App with <Heart size={14} className="mx-1 text-red-500 animate-pulse fill-current" /> by Naeem
              </p>
            </footer>
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}