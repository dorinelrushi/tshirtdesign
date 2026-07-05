import React from "react";

export default function TechSection({ t }) {
  return (
    <section id="features-section" className="py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Technical description */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-1 bg-indigo-950/60 border border-indigo-950 px-3 py-1 rounded-full text-xs font-semibold text-indigo-400">
              {t.tech_badge}
            </div>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
              {t.tech_title}
            </h3>
            <p className="text-zinc-400 text-base leading-relaxed">
              {t.tech_desc}
            </p>

            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="w-10 h-10 rounded-lg bg-indigo-900/20 border border-indigo-800/40 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">{t.tech_item1_title}</h4>
                  <p className="text-xs text-zinc-400 mt-0.5">{t.tech_item1_desc}</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-10 h-10 rounded-lg bg-indigo-900/20 border border-indigo-800/40 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">{t.tech_item2_title}</h4>
                  <p className="text-xs text-zinc-400 mt-0.5">{t.tech_item2_desc}</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-10 h-10 rounded-lg bg-indigo-900/20 border border-indigo-800/40 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">{t.tech_item3_title}</h4>
                  <p className="text-xs text-zinc-400 mt-0.5">{t.tech_item3_desc}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Cards Grid */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* Card 1 */}
              <div className="bg-zinc-900/40 border border-zinc-900 rounded-3xl p-6 hover:border-zinc-800/80 transition-all duration-200">
                <span className="text-indigo-400 font-mono text-xs block mb-2">{t.card1_num}</span>
                <h4 className="text-lg font-bold text-white mb-2">{t.card1_title}</h4>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {t.card1_desc}
                </p>
              </div>

              {/* Card 2 */}
              <div className="bg-zinc-900/40 border border-zinc-900 rounded-3xl p-6 hover:border-zinc-800/80 transition-all duration-200">
                <span className="text-indigo-400 font-mono text-xs block mb-2">{t.card2_num}</span>
                <h4 className="text-lg font-bold text-white mb-2">{t.card2_title}</h4>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {t.card2_desc}
                </p>
              </div>

              {/* Card 3 */}
              <div className="bg-zinc-900/40 border border-zinc-900 rounded-3xl p-6 hover:border-zinc-800/80 transition-all duration-200">
                <span className="text-indigo-400 font-mono text-xs block mb-2">{t.card3_num}</span>
                <h4 className="text-lg font-bold text-white mb-2">{t.card3_title}</h4>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {t.card3_desc}
                </p>
              </div>

              {/* Card 4 */}
              <div className="bg-zinc-900/40 border border-zinc-900 rounded-3xl p-6 hover:border-zinc-800/80 transition-all duration-200">
                <span className="text-indigo-400 font-mono text-xs block mb-2">{t.card4_num}</span>
                <h4 className="text-lg font-bold text-white mb-2">{t.card4_title}</h4>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {t.card4_desc}
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
