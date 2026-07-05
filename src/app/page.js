"use client";

import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Visualizer from "./components/Visualizer";
import Footer from "./components/Footer";
import HeroSection from "./components/HeroSection";
import TechSection from "./components/TechSection";
import BlanksSection from "./components/BlanksSection";
import QuoteSection from "./components/QuoteSection";

const PAGE_TRANSLATIONS = {
  en: {
    hero_badge: "Real-Time Customizer v2.0",
    hero_title_1: "Premium Stitching,",
    hero_title_2: "Visualized Instantly.",
    hero_desc: "Upload your SVG or high-resolution PNG artwork. Experience our high-fidelity embroidery simulator. Drag, scale, and adjust your design to see stitch-perfect mockups on premium weight garments.",
    hero_cta_start: "Launch Customizer",
    hero_cta_learn: "Learn More",
    trust_stitch: "Stitch count detection",
    trust_pinch: "Pinch & Drag controls",
    trust_files: "PNG & SVG files",
    trust_export: "Export Mockups",
    workbench_title: "Interactive Stitch Workbench",
    workbench_desc: "Reposition, scale, rotate, and colorize your design directly on the garment.",
    // Tech Section
    tech_badge: "🔬 Technical Excellence",
    tech_title: "Thread-Level Mockup Technology",
    tech_desc: "Unlike traditional flat printing customizers, our engine simulates actual embroidered texture. Shadows and lighting adjust depending on thread angle, depth, and density.",
    tech_item1_title: "Weave Shader",
    tech_item1_desc: "Calculates displacement map matrices to render stitches overlapping the underlying garment grain.",
    tech_item2_title: "Stitch Count Evaluator",
    tech_item2_desc: "Calculates stitch count based on scale, ensuring design elements stay inside embroidery safe-zones.",
    tech_item3_title: "Responsive Touch Optimization",
    tech_item3_desc: "Custom layout utilizes percentage coordinate translation for a native touch-and-pinch scale experience on mobile.",
    // Tech Cards
    card1_num: "01 / PREVIEW",
    card1_title: "High Resolution Exports",
    card1_desc: "Download transparent mockups up to 1500px resolution, color-matched to your specifications for client sheets or internal proofing.",
    card2_num: "02 / EMBROIDERY",
    card2_title: "Thread Compatibility",
    card2_desc: "Visualizer matches colors with real Madeira & Isacord polyester threads. Maximize contrast, design readability, and color fidelity.",
    card3_num: "03 / FABRICS",
    card3_title: "Puckering Safety Check",
    card3_desc: "Adjusting scale prompts dynamic warnings if stitching gets too dense for lighter weight fabrics, preventing fabric bunching.",
    card4_num: "04 / PLACEMENTS",
    card4_title: "Automated Sizing",
    card4_desc: "Toggle Left Chest or Center presets. The dashboard calculates correct alignment sizes automatically for perfect chest or back positioning.",
    // Blanks Section
    blanks_title: "Premium Blank Garments",
    blanks_subtitle: "Specifically curated fabrics optimized for high thread-count embroidery.",
    blank1_tag: "Featured",
    blank1_title: "Luxury Heavyweight Tee",
    blank1_desc: "240 GSM (7.1 oz/yd²) premium combed ringspun cotton. Ultra tight knit weave reduces needle puckering.",
    blank1_limit: "35,000 stitches",
    blank2_tag: "Premium Fleece",
    blank2_title: "Signature Boxy Hoodie",
    blank2_desc: "450 GSM (13.3 oz/yd²) heavy organic cotton brushback fleece. Heavy density handles massive designs with ease.",
    blank2_limit: "55,000 stitches",
    blank3_tag: "Classic Crew",
    blank3_title: "French Terry Sweatshirt",
    blank3_desc: "380 GSM midweight loops-back terry. Perfect surface structure for intricate text and multi-color logo fills.",
    blank3_limit: "45,000 stitches",
    limit_label: "Thread Count Limit:",
    // Quote Section
    quote_title: "Request an Expert Quote",
    quote_subtitle: "Submit your details and preview. Our production designers will review stitch layouts manually.",
    form_name: "Your Name",
    form_name_placeholder: "John Doe",
    form_email: "Email Address",
    form_email_placeholder: "john@company.com",
    form_qty: "Estimated Quantity",
    form_qty_opt1: "12 - 24 units",
    form_qty_opt2: "25 - 49 units",
    form_qty_opt3: "50 - 99 units",
    form_qty_opt4: "100 - 249 units",
    form_qty_opt5: "250+ units",
    form_garment: "Garment Selection",
    form_notes: "Special Instructions / Notes",
    form_notes_placeholder: "Specify stitch placement updates, thread colors (e.g. metallic silver), or deadline requirements...",
    form_submit: "Submit Quote Inquiry",
    success_title: "Quote Request Received!",
    success_desc1: "Thank you, ",
    success_desc2: ". We've sent a confirmation to ",
    success_desc3: ". A master stitch-technician will email you in less than 2 hours.",
  },
  sq: {
    hero_badge: "Personalizuesi në Kohë Reale v2.0",
    hero_title_1: "Qëndisje Premium,",
    hero_title_2: "Vizualizuar Menjëherë.",
    hero_desc: "Ngarkoni logon tuaj në formatet SVG ose PNG me rezolucion të lartë. Provoni simulatorin tonë të qëndisjes me saktësi të lartë. Tërhiqeni, ndryshoni përmasat dhe rrotullojeni dizajnin tuaj në bluzat më cilësore.",
    hero_cta_start: "Hap Vizualizuesin",
    hero_cta_learn: "Mëso më shumë",
    trust_stitch: "Detektim i numrit të fijeve",
    trust_pinch: "Kontrolle me prekje & tërheqje",
    trust_files: "Skedarë PNG & SVG",
    trust_export: "Eksporto Modelin",
    workbench_title: "Tryeza Interaktive e Qëndisjes",
    workbench_desc: "Poziciononi, zmadhoni, rrotulloni dhe ngjyrosni dizajnin tuaj direkt mbi rrobë.",
    // Tech Section
    tech_badge: "🔬 Ekselencë Teknike",
    tech_title: "Teknologjia e Qëndisjes në Nivel Fijeje",
    tech_desc: "Ndryshe nga vizualizuesit e thjeshtë të printimit, motori ynë simulon qëndisjen reale. Hijet dhe drita përshtaten në bazë të këndit, thellësisë dhe dendësisë së fijeve.",
    tech_item1_title: "Hije e Teksturuar",
    tech_item1_desc: "Kalkulon matricat e zhvendosjes për të shfaqur fijet që mbivendosen mbi strukturën e rrobës.",
    tech_item2_title: "Vlerësuesi i Numrit të Fijeve",
    tech_item2_desc: "Kalkulon numrin e qepjeve sipas madhësisë, duke siguruar që dizajni të qëndrojë në zonën e sigurt.",
    tech_item3_title: "Optimizim me Prekje për Celular",
    tech_item3_desc: "Struktura jonë e programuar në përqindje lejon lëvizjen dhe zmadhimin natyral me gisht në ekranet me prekje.",
    // Tech Cards
    card1_num: "01 / PARAPAMJE",
    card1_title: "Shkarkime me Rezolucion të Lartë",
    card1_desc: "Shkarkoni modele transparente deri në 1500px, me ngjyra të përputhura saktësisht për klientët ose stafin tuaj.",
    card2_num: "02 / QËNDISJE",
    card2_title: "Përputhshmëria e Fijes",
    card2_desc: "Vizualizuesi përputh ngjyrat me fijet reale poliestër Madeira & Isacord për kontrast dhe saktësi maksimale.",
    card3_num: "03 / MATERIALET",
    card3_title: "Kontrolli i Rrudhosjes së Rrobës",
    card3_desc: "Ndryshimi i përmasave jep paralajmërime nëse qepja bëhet shumë e rëndë për rrobat e lehta, duke shmangur rrudhosjen.",
    card4_num: "04 / VENDOSJA",
    card4_title: "Përmasa Automatike",
    card4_desc: "Zgjidhni vendosjen në Qendër ose në të Majtë. Paneli llogarit automatikisht përmasat ideale për çdo bluzë.",
    // Blanks Section
    blanks_title: "Bluzat tona Premium",
    blanks_subtitle: "Materiale të zgjedhura posaçërisht dhe të optimizuara për qëndisje me numër të lartë fijesh.",
    blank1_tag: "Më e Shitur",
    blank1_title: "Bluzë Luksoze e Rëndë",
    blank1_desc: "240 GSM pambuk premium i krehur. Thurja e ngjeshur shmang rrudhosjen e materialit gjatë qëndisjes.",
    blank1_limit: "35,000 qepje",
    blank2_tag: "Fleece Premium",
    blank2_title: "Duks i Rëndë me Kapele",
    blank2_desc: "450 GSM pambuk organik i rëndë me push nga brenda. Trajton me lehtësi dizajnet më të rënda dhe të mëdha.",
    blank2_limit: "55,000 qepje",
    blank3_tag: "Krijuar për Qëndisje",
    blank3_title: "Duks French Terry Classic",
    blank3_desc: "380 GSM duks i ndërmjetëm terry. Sipërfaqe perfekte për tekste të imta dhe logo me shumë ngjyra.",
    blank3_limit: "45,000 qepje",
    limit_label: "Limiti i Qepjeve:",
    // Quote Section
    quote_title: "Kërkoni një Kuotim Profesional",
    quote_subtitle: "Dërgoni të dhënat tuaja dhe dizajnin. Dizajnerët tanë të prodhimit do të shqyrtojnë modelin manualisht.",
    form_name: "Emri Juaj",
    form_name_placeholder: "John Doe",
    form_email: "Adresa Email",
    form_email_placeholder: "john@kompania.com",
    form_qty: "Sasia e Parashikuar",
    form_qty_opt1: "12 - 24 njësi",
    form_qty_opt2: "25 - 49 njësi",
    form_qty_opt3: "50 - 99 njësi",
    form_qty_opt4: "100 - 249 njësi",
    form_qty_opt5: "250+ njësi",
    form_garment: "Zgjedhja e Rrobës",
    form_notes: "Udhëzime të Veçanta / Shënime",
    form_notes_placeholder: "Caktoni ngjyrat e fijeve (p.sh. argjend metalik), udhëzime për vendosjen ose afatet e dërgesës...",
    form_submit: "Dërgo Kërkesën për Kuotim",
    success_title: "Kërkesa u Pranua!",
    success_desc1: "Faleminderit, ",
    success_desc2: ". Kemi dërguar një email konfirmimi te ",
    success_desc3: ". Një specialist i qëndisjes do t'ju kontaktojë brenda 2 orëve.",
  }
};

export default function Home() {
  const [lang, setLang] = useState("en");

  const t = PAGE_TRANSLATIONS[lang];

  return (
    <div className="min-h-screen bg-[#0B0F19] text-zinc-100 font-sans flex flex-col selection:bg-indigo-500/30 selection:text-indigo-200">
      
      {/* Decorative Blur Orbs */}
      <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none z-0" />
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-1/4 left-1/3 w-[450px] h-[450px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none z-0" />

      {/* Navigation */}
      <Navbar lang={lang} setLang={setLang} />

      {/* Main Container */}
      <main className="flex-1 flex flex-col relative z-10">
        
        {/* HERO SECTION */}
        <HeroSection t={t} />

        {/* VISUALIZER SECTION */}
        <section id="visualizer-section" className="w-full py-12 bg-zinc-950/40 border-y border-zinc-900 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-xl mx-auto mb-10">
              <h2 className="text-3xl font-extrabold text-white sm:text-4xl tracking-tight">{t.workbench_title}</h2>
              <p className="text-sm text-zinc-400 mt-2">{t.workbench_desc}</p>
            </div>
            <Visualizer lang={lang} />
          </div>
        </section>

        {/* TECH & STITCH SPECIFICATIONS */}
        <TechSection t={t} />

        {/* GARMENTS HIGHLIGHT */}
        <BlanksSection t={t} />

        {/* QUOTE FORM SECTION */}
        <QuoteSection t={t} lang={lang} />

      </main>

      {/* Footer */}
      <Footer />

    </div>
  );
}
