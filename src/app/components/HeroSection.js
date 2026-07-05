import React from "react";

export default function HeroSection({ t }) {
  return (
    <section className="relative overflow-hidden pt-16 pb-12 lg:pt-28 lg:pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Tagline Badge */}
        <div className="inline-flex items-center gap-1.5 bg-indigo-950/60 border border-indigo-800/40 rounded-full px-4 py-1.5 mb-6 backdrop-blur-sm">
          <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-ping" />
          <span className="text-xs font-semibold text-indigo-300 tracking-wide uppercase">{t.hero_badge}</span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-[1.1] mb-6">
          {t.hero_title_1} <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-violet-400 to-fuchsia-400">
            {t.hero_title_2}
          </span>
        </h1>

        {/* Paragraph */}
        <p className="text-base sm:text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed mb-10">
          {t.hero_desc}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#visualizer-section"
            className="w-full sm:w-auto bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-bold px-8 py-4 rounded-2xl shadow-xl shadow-indigo-600/20 hover:shadow-indigo-600/30 transition-all text-base text-center cursor-pointer"
          >
            {t.hero_cta_start}
          </a>
          <a
            href="#features-section"
            className="w-full sm:w-auto bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 text-zinc-300 font-semibold px-8 py-4 rounded-2xl transition text-base text-center"
          >
            {t.hero_cta_learn}
          </a>
        </div>

        {/* Trust badge icons */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto text-zinc-500 text-xs sm:text-sm font-semibold border-t border-zinc-900 pt-8">
          <div className="flex items-center justify-center gap-2">
            <svg className="w-4 h-4 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            {t.trust_stitch}
          </div>
          <div className="flex items-center justify-center gap-2">
            <svg className="w-4 h-4 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            {t.trust_pinch}
          </div>
          <div className="flex items-center justify-center gap-2">
            <svg className="w-4 h-4 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            {t.trust_files}
          </div>
          <div className="flex items-center justify-center gap-2">
            <svg className="w-4 h-4 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            {t.trust_export}
          </div>
        </div>

      </div>
    </section>
  );
}
