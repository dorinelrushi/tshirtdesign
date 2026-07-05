"use client";

import React, { useState } from "react";

const NAV_TRANSLATIONS = {
  en: {
    visualizer: "Visualizer",
    tech: "Stitch Tech",
    garments: "Garments",
    quotes: "Pricing & Quotes",
    cta: "Start Designing",
  },
  sq: {
    visualizer: "Vizualizuesi",
    tech: "Teknologjia",
    garments: "Bluzat",
    quotes: "Çmimet & Kuotimet",
    cta: "Fillo Dizajnimin",
  }
};

export default function Navbar({ lang, setLang }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = NAV_TRANSLATIONS[lang || "en"];

  return (
    <nav className="w-full bg-zinc-950/80 border-b border-zinc-900 sticky top-0 z-50 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
              </svg>
            </div>
            <div>
              <span className="text-lg font-black tracking-wider text-white uppercase block">ThreadCraft</span>
              <span className="text-[10px] text-zinc-400 font-bold tracking-widest uppercase block -mt-1">Studio</span>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#visualizer-section" className="text-sm font-medium text-zinc-300 hover:text-white transition-colors">
              {t.visualizer}
            </a>
            <a href="#features-section" className="text-sm font-medium text-zinc-300 hover:text-white transition-colors">
              {t.tech}
            </a>
            <a href="#garments-section" className="text-sm font-medium text-zinc-300 hover:text-white transition-colors">
              {t.garments}
            </a>
            <a href="#quote-section" className="text-sm font-medium text-zinc-300 hover:text-white transition-colors">
              {t.quotes}
            </a>
          </div>

          {/* Desktop Actions (CTA + Language Toggle) */}
          <div className="hidden md:flex items-center gap-4">
            {/* Language Switcher */}
            <button
              onClick={() => setLang(lang === "en" ? "sq" : "en")}
              className="bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-zinc-300 font-bold px-3 py-2 rounded-xl text-xs flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <span>🌐</span>
              <span>{lang === "en" ? "Shqip" : "English"}</span>
            </button>

            <a
              href="#visualizer-section"
              className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm px-5 py-2.5 rounded-xl shadow-lg shadow-indigo-600/20 transition-all duration-200"
            >
              {t.cta}
            </a>
          </div>

          {/* Mobile Menu & Language Toggle button */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={() => setLang(lang === "en" ? "sq" : "en")}
              className="bg-zinc-900 border border-zinc-800 text-zinc-300 font-bold px-2 py-1.5 rounded-lg text-[11px] flex items-center gap-1 cursor-pointer"
            >
              <span>{lang === "en" ? "SQ" : "EN"}</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-zinc-400 hover:text-white p-2 focus:outline-none"
            >
              {mobileMenuOpen ? (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-zinc-950 border-b border-zinc-900 px-4 pt-2 pb-6 space-y-3">
          <a
            href="#visualizer-section"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-medium text-zinc-300 hover:text-white py-2"
          >
            {t.visualizer}
          </a>
          <a
            href="#features-section"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-medium text-zinc-300 hover:text-white py-2"
          >
            {t.tech}
          </a>
          <a
            href="#garments-section"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-medium text-zinc-300 hover:text-white py-2"
          >
            {t.garments}
          </a>
          <a
            href="#quote-section"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-medium text-zinc-300 hover:text-white py-2"
          >
            {t.quotes}
          </a>
          <div className="pt-2">
            <a
              href="#visualizer-section"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3 rounded-xl transition"
            >
              {t.cta}
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
