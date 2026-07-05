import React from "react";

export default function BlanksSection({ t }) {
  return (
    <section id="garments-section" className="py-16 bg-zinc-950/40 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-16">
          <h2 className="text-3xl font-extrabold text-white tracking-tight">{t.blanks_title}</h2>
          <p className="text-sm text-zinc-400 mt-2">{t.blanks_subtitle}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Garment 1 */}
          <div className="bg-zinc-900/30 border border-zinc-900 rounded-3xl overflow-hidden hover:border-zinc-800 transition duration-300 flex flex-col">
            <div className="aspect-square bg-zinc-950 p-8 flex items-center justify-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-zinc-900/40" />
              <img src="/tshirt.png" alt="Classic T-shirt" className="w-4/5 h-4/5 object-contain relative z-10 group-hover:scale-105 transition-transform" />
              <span className="absolute top-4 left-4 bg-indigo-600/80 text-white text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-full z-20 backdrop-blur-sm">{t.blank1_tag}</span>
            </div>
            <div className="p-6 space-y-2">
              <h4 className="text-lg font-bold text-white">{t.blank1_title}</h4>
              <p className="text-xs text-zinc-400">{t.blank1_desc}</p>
              <hr className="border-zinc-900 my-4" />
              <div className="flex justify-between items-center text-xs font-bold">
                <span className="text-zinc-500">{t.limit_label}</span>
                <span className="text-indigo-400">{t.blank1_limit}</span>
              </div>
            </div>
          </div>

          {/* Garment 2 */}
          <div className="bg-zinc-900/30 border border-zinc-900 rounded-3xl overflow-hidden hover:border-zinc-800 transition duration-300 flex flex-col">
            <div className="aspect-square bg-zinc-950 p-8 flex items-center justify-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-zinc-900/40" />
              <img src="/tshirt.png" alt="Heavy Hoodie" className="w-4/5 h-4/5 object-contain relative z-10 group-hover:scale-105 transition-transform" style={{ filter: "hue-rotate(120deg) brightness(0.6)" }} />
              <span className="absolute top-4 left-4 bg-zinc-800 text-zinc-300 text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-full z-20">{t.blank2_tag}</span>
            </div>
            <div className="p-6 space-y-2">
              <h4 className="text-lg font-bold text-white">{t.blank2_title}</h4>
              <p className="text-xs text-zinc-400">{t.blank2_desc}</p>
              <hr className="border-zinc-900 my-4" />
              <div className="flex justify-between items-center text-xs font-bold">
                <span className="text-zinc-500">{t.limit_label}</span>
                <span className="text-indigo-400">{t.blank2_limit}</span>
              </div>
            </div>
          </div>

          {/* Garment 3 */}
          <div className="bg-zinc-900/30 border border-zinc-900 rounded-3xl overflow-hidden hover:border-zinc-800 transition duration-300 flex flex-col">
            <div className="aspect-square bg-zinc-950 p-8 flex items-center justify-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-zinc-900/40" />
              <img src="/tshirt.png" alt="Crewneck sweatshirt" className="w-4/5 h-4/5 object-contain relative z-10 group-hover:scale-105 transition-transform" style={{ filter: "hue-rotate(240deg) brightness(0.8)" }} />
              <span className="absolute top-4 left-4 bg-zinc-800 text-zinc-300 text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-full z-20">{t.blank3_tag}</span>
            </div>
            <div className="p-6 space-y-2">
              <h4 className="text-lg font-bold text-white">{t.blank3_title}</h4>
              <p className="text-xs text-zinc-400">{t.blank3_desc}</p>
              <hr className="border-zinc-900 my-4" />
              <div className="flex justify-between items-center text-xs font-bold">
                <span className="text-zinc-500">{t.limit_label}</span>
                <span className="text-indigo-400">{t.blank3_limit}</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
