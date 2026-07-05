import React from "react";

export default function Footer() {
  return (
    <footer className="w-full bg-zinc-950 border-t border-zinc-900 py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Logo & Tagline */}
          <div className="space-y-4 col-span-1 md:col-span-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center">
                <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                </svg>
              </div>
              <span className="text-md font-extrabold tracking-wider text-white uppercase">ThreadCraft Studio</span>
            </div>
            <p className="text-sm text-zinc-400 max-w-sm leading-relaxed">
              We translate digital creativity into luxurious thread embroidery. Elevate your apparel with unmatched detail, texture, and durability.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-zinc-300 uppercase tracking-widest">Platform</h4>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li><a href="#visualizer-section" className="hover:text-indigo-400 transition-colors">Visualizer Editor</a></li>
              <li><a href="#garments-section" className="hover:text-indigo-400 transition-colors">Blank Garments Catalog</a></li>
              <li><a href="#features-section" className="hover:text-indigo-400 transition-colors">Stitch Specifications</a></li>
            </ul>
          </div>

          {/* Contact & Support */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-zinc-300 uppercase tracking-widest">Contact Us</h4>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li>Email: <span className="text-zinc-300">hello@threadcraft.studio</span></li>
              <li>Phone: <span className="text-zinc-300">+1 (800) 555-STITCH</span></li>
              <li>Hours: <span className="text-zinc-300">Mon - Fri, 9am - 6pm EST</span></li>
            </ul>
          </div>

        </div>

        <hr className="border-zinc-900 my-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 gap-4">
          <span>&copy; {new Date().getFullYear()} ThreadCraft Studio Inc. All rights reserved.</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-zinc-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-zinc-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-zinc-400 transition-colors">Cookie Preferences</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
