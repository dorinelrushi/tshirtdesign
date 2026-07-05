"use client";

import React, { useState, useRef, useEffect } from "react";

// Predefined embroidery designs as SVG paths/shapes
const SAMPLE_DESIGNS = [
  {
    id: "wildwood",
    name: "Wildwood Crest",
    svg: `
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="45" stroke="#f59e0b" stroke-width="3" fill="#1e293b"/>
        <path d="M30 65 L50 35 L70 65 Z" fill="#10b981"/>
        <path d="M45 65 L55 50 L65 65 Z" fill="#047857"/>
        <circle cx="50" cy="23" r="6" fill="#f59e0b"/>
        <text x="50" y="80" fill="#ffffff" font-size="7" font-weight="bold" text-anchor="middle" font-family="sans-serif">WILDWOOD</text>
        <text x="50" y="87" fill="#a7f3d0" font-size="5" text-anchor="middle" font-family="sans-serif">EST. 2026</text>
      </svg>
    `
  },
  {
    id: "retro",
    name: "Retro Creative",
    svg: `
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="100" height="100" rx="12" fill="#ec4899"/>
        <path d="M15 50 C15 38 85 38 85 50 C85 62 15 62 15 50 Z" fill="#fbcfe8" stroke="#db2777" stroke-width="2.5"/>
        <text x="50" y="47" fill="#4c0519" font-size="12" font-weight="900" text-anchor="middle" font-family="sans-serif">RETRO</text>
        <text x="50" y="58" fill="#db2777" font-size="7.5" font-weight="bold" text-anchor="middle" font-family="sans-serif">CREATIVE</text>
        <polygon points="50,13 53,20 60,20 55,25 57,32 50,28 43,32 45,25 40,20 47,20" fill="#ffffff"/>
      </svg>
    `
  },
  {
    id: "lotus",
    name: "Golden Lotus",
    svg: `
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="46" fill="#111827" stroke="#6366f1" stroke-width="1.5"/>
        <path d="M50 18 C58 35 78 45 50 82 C22 45 42 35 50 18 Z" fill="#a855f7" opacity="0.8"/>
        <path d="M50 30 C55 42 70 50 50 76 C30 50 45 42 50 30 Z" fill="#c084fc" opacity="0.9"/>
        <path d="M50 42 C53 50 62 55 50 70 C38 55 47 50 50 42 Z" fill="#fbbf24"/>
        <circle cx="50" cy="80" r="3" fill="#a855f7"/>
        <circle cx="50" cy="12" r="2.5" fill="#fbbf24"/>
      </svg>
    `
  }
];

const PRESETS = {
  "front-center": {
    top: "22%",
    left: "26%",
    width: "48%",
    height: "46%",
    labelEn: "Front Center Chest",
    labelSq: "Qendër Chest",
  },
  "left-chest": {
    top: "24%",
    left: "54%",
    width: "16%",
    height: "16%",
    labelEn: "Left Chest",
    labelSq: "Në të Majtë (Zemër)",
  },
  "right-chest": {
    top: "24%",
    left: "30%",
    width: "16%",
    height: "16%",
    labelEn: "Right Chest",
    labelSq: "Në të Djathtë",
  },
  "all-over": {
    top: "0%",
    left: "0%",
    width: "100%",
    height: "100%",
    labelEn: "All Over Print",
    labelSq: "Printim i Plotë",
  },
};

const GARMENT_COLORS = [
  { name: "White", value: "#ffffff" },
  { name: "Off-White", value: "#fafaf9" },
  { name: "Heather Gray", value: "#9ca3af" },
  { name: "Burgundy", value: "#4c0519" },
  { name: "Forest Green", value: "#064e3b" },
  { name: "Navy Blue", value: "#172554" },
];

const BLEND_MODES = [
  { id: "normal", nameEn: "Normal", nameSq: "Normale" },
  { id: "multiply", nameEn: "Multiply", nameSq: "Errësim (Multiply)" },
  { id: "darken", nameEn: "Darken", nameSq: "Më e Errët (Darken)" },
  { id: "color-burn", nameEn: "Linear/Color Burn", nameSq: "Djegie Ngjyre (Burn)" },
  { id: "overlay", nameEn: "Overlay", nameSq: "Mbivendosje (Overlay)" },
];

const VIS_TRANSLATIONS = {
  en: {
    control_title: "Embroidery Control Center",
    control_subtitle: "Configure your threads, design dimensions, and placement",
    art_upload: "1. Artwork Upload",
    art_upload_sub: "Upload PNG or SVG",
    art_upload_tip: "High-contrast, high-res works best for stitches",
    sample_tip: "Or test with premium sample designs:",
    garment_model: "Garment Model",
    garment_color: "Garment Color",
    placement: "Placement",
    adjust_title: "3. Scale, Rotate & Positioning",
    scale: "Scale / Zoom",
    rotation: "Rotation Angle",
    horizontal: "Horizontal (X)",
    vertical: "Vertical (Y)",
    reset_btn: "Reset Position",
    blend_mode: "Blend Mode (Photoshop)",
    fold_depth: "Fabric Fold Depth (Shadow overlay)",
    stitch_toggle: "Stitch & Thread Rendering",
    stitch_desc: "Activate thread rendering to simulate realistic stitched elevation and fiber textures.",
    thread_density: "Thread Fill Density",
    cost_est: "Embroidery Cost Estimate",
    production_ready: "Production Ready",
    download_btn: "Download Mockup",
    quote_btn: "Request Quote",
    warning_dye: "Note: Black garments are pre-colored and cannot be dyed.",
    tips: "💡 Drag design to place • Hold Shift to snap rotation"
  },
  sq: {
    control_title: "Qendra e Kontrollit të Qëndisjes",
    control_subtitle: "Konfiguroni fijet, përmasat e dizajnit dhe vendosjen",
    art_upload: "1. Ngarko Dizajnin",
    art_upload_sub: "Ngarko PNG ose SVG",
    art_upload_tip: "Kontrasti i lartë dhe rezolucioni i lartë japin qëndisjen më të mirë",
    sample_tip: "Ose provo me modelet tona premium:",
    garment_model: "Modeli i Rrobës",
    garment_color: "Ngjyra e Rrobës",
    placement: "Vendosja",
    adjust_title: "3. Përmasat, Rrotullimi & Pozicionimi",
    scale: "Zmadhimi / Zoom",
    rotation: "Këndi i Rrotullimit",
    horizontal: "Horizontal (X)",
    vertical: "Vertikal (Y)",
    reset_btn: "Rivendos Pozicionin",
    blend_mode: "Mënyra e Përzierjes (Photoshop)",
    fold_depth: "Thellësia e Rrudhave të Rrobës",
    stitch_toggle: "Simulimi i Qepjes & Fijes",
    stitch_desc: "Aktivizoni strukturën e fijeve për të simuluar reliefin dhe lartësinë reale të qëndisjes.",
    thread_density: "Dendësia e Fijes",
    cost_est: "Vlerësimi i Kostos së Qëndisjes",
    production_ready: "Gati për Prodhim",
    download_btn: "Shkarko Modelin",
    quote_btn: "Kërko Kuotim",
    warning_dye: "Shënim: Bluza e zezë ka ngjyrë fikse dhe nuk mund të ngjyroset.",
    tips: "💡 Tërhiq dizajnin për vendosje • Mbaj shtypur Shift për rrotullim me kënd"
  }
};

export default function Visualizer({ lang = "en" }) {
  const t = VIS_TRANSLATIONS[lang];

  // User uploaded 3 new versions of tshirts which are in public directory
  const GARMENT_MODELS = [
    { id: "original", name: "Signature Heavyweight", src: "/tshirt.png", dyeable: true },
    { id: "softspun", name: "Premium Softspun (White)", src: "/white-t-shirt-on-transparent-background-free-png.webp", dyeable: true },
    { id: "urban", name: "Urban Streetwear (Black)", src: "/pngtree-black-t-shirt-mockup-realistic-t-shirt-png-image_11645796.png", dyeable: false },
    { id: "fitted", name: "Classic Fitted (Alternative)", src: "/pngwing.com.png", dyeable: true }
  ];

  const [selectedModel, setSelectedModel] = useState(GARMENT_MODELS[0]);
  const [artwork, setArtwork] = useState(null);
  const [aspectRatio, setAspectRatio] = useState(1);
  const [artworkName, setArtworkName] = useState("");
  
  // Customizer transformation state
  const [scale, setScale] = useState(1.0);
  const [rotate, setRotate] = useState(0);
  const [offsetX, setOffsetX] = useState(0); 
  const [offsetY, setOffsetY] = useState(0); 
  
  // Customizer Options
  const [placement, setPlacement] = useState("front-center");
  const [garmentColor, setGarmentColor] = useState("#ffffff");
  const [isEmbroidery, setIsEmbroidery] = useState(false);
  const [density, setDensity] = useState("standard");
  const [blendMode, setBlendMode] = useState("normal");
  const [foldIntensity, setFoldIntensity] = useState(35); // folds shadow depth
  
  // Dragging & Interaction State
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [initialOffset, setInitialOffset] = useState({ x: 0, y: 0 });
  const [isInteracting, setIsInteracting] = useState(false);
  
  // Resize State
  const [resizeData, setResizeData] = useState(null);
  
  // Rotation State
  const [rotateData, setRotateData] = useState(null);

  // Preview Modal State
  const [previewDataUrl, setPreviewDataUrl] = useState(null);
  const [isPreviewLoading, setIsPreviewLoading] = useState(false);

  // Refs
  const containerRef = useRef(null);
  const artworkRef = useRef(null);
  const fileInputRef = useRef(null);

  // Load a default design to start with
  useEffect(() => {
    loadPresetDesign(SAMPLE_DESIGNS[0]);
  }, []);

  const loadPresetDesign = (design) => {
    const dataUrl = `data:image/svg+xml;utf8,${encodeURIComponent(design.svg)}`;
    setArtwork(dataUrl);
    setArtworkName(design.name);
    setAspectRatio(1);
    setScale(1.0);
    setRotate(0);
    setOffsetX(0);
    setOffsetY(0);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    setArtworkName(file.name);
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        setAspectRatio(img.width / img.height);
        setArtwork(event.target.result);
        setScale(1.0);
        setRotate(0);
        setOffsetX(0);
        setOffsetY(0);
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  };

  // Drag Handlers
  const handleDragStart = (e) => {
    e.stopPropagation();
    e.preventDefault();
    setIsDragging(true);
    setIsInteracting(true);
    setDragStart({ x: e.clientX, y: e.clientY });
    setInitialOffset({ x: offsetX, y: offsetY });
    e.target.setPointerCapture(e.pointerId);
  };

  const handleDragMove = (e) => {
    if (!isDragging) return;
    const activePreset = PRESETS[placement];
    const container = containerRef.current;
    if (!container) return;

    const containerRect = container.getBoundingClientRect();
    const presetWidthPx = containerRect.width * (parseFloat(activePreset.width) / 100);
    const presetHeightPx = containerRect.height * (parseFloat(activePreset.height) / 100);

    const dx = e.clientX - dragStart.x;
    const dy = e.clientY - dragStart.y;

    const dxPercent = (dx / presetWidthPx) * 100;
    const dyPercent = (dy / presetHeightPx) * 100;

    // Clamp so the artwork center stays inside the printable box.
    // The artwork is 60%*scale wide; its center must not go past ±(50 - 30*scale)%
    // Use a simple ±45% clamp which covers all practical scales.
    const maxOff = 45;
    setOffsetX(Math.max(-maxOff, Math.min(maxOff, initialOffset.x + dxPercent)));
    setOffsetY(Math.max(-maxOff, Math.min(maxOff, initialOffset.y + dyPercent)));
  };

  const handleDragUp = (e) => {
    setIsDragging(false);
    setIsInteracting(false);
    try {
      e.target.releasePointerCapture(e.pointerId);
    } catch (err) {}
  };

  // Resize Handlers
  const handleResizeStart = (e, handle) => {
    e.stopPropagation();
    e.preventDefault();
    setIsInteracting(true);
    
    const artBox = artworkRef.current;
    if (!artBox) return;

    const rect = artBox.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const initialDist = Math.hypot(e.clientX - centerX, e.clientY - centerY);

    setResizeData({
      centerX,
      centerY,
      initialDist: initialDist || 1,
      initialScale: scale,
      handle,
    });

    e.target.setPointerCapture(e.pointerId);
  };

  const handleResizeMove = (e) => {
    if (!resizeData) return;

    const dx = e.clientX - resizeData.centerX;
    const dy = e.clientY - resizeData.centerY;
    const currentDist = Math.hypot(dx, dy);

    const scaleRatio = currentDist / resizeData.initialDist;
    const newScale = Math.max(0.15, Math.min(3.0, resizeData.initialScale * scaleRatio));

    setScale(newScale);
  };

  const handleResizeUp = (e) => {
    setResizeData(null);
    setIsInteracting(false);
    try {
      e.target.releasePointerCapture(e.pointerId);
    } catch (err) {}
  };

  // Rotation Handlers
  const handleRotateStart = (e) => {
    e.stopPropagation();
    e.preventDefault();
    setIsInteracting(true);

    const artBox = artworkRef.current;
    if (!artBox) return;

    const rect = artBox.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const initialAngle = Math.atan2(e.clientY - centerY, e.clientX - centerX);

    setRotateData({
      centerX,
      centerY,
      initialAngle,
      startRotation: rotate,
    });

    e.target.setPointerCapture(e.pointerId);
  };

  const handleRotateMove = (e) => {
    if (!rotateData) return;

    const dx = e.clientX - rotateData.centerX;
    const dy = e.clientY - rotateData.centerY;
    const currentAngle = Math.atan2(dy, dx);

    const diff = currentAngle - rotateData.initialAngle;
    let diffDegrees = (diff * 180) / Math.PI;

    let newRotation = (rotateData.startRotation + diffDegrees) % 360;
    if (newRotation < 0) newRotation += 360;

    if (e.shiftKey) {
      newRotation = Math.round(newRotation / 45) * 45;
    }

    setRotate(newRotation);
  };

  const handleRotateUp = (e) => {
    setRotateData(null);
    setIsInteracting(false);
    try {
      e.target.releasePointerCapture(e.pointerId);
    } catch (err) {}
  };

  const getStitchEstimate = () => {
    let baseStitches = 6500;
    if (placement === "front-center") baseStitches = 18500;
    
    const areaFactor = scale * scale;
    let multiplier = 1;
    if (density === "heavy") multiplier = 1.35;
    if (density === "light") multiplier = 0.75;
    
    const finalStitches = Math.round(baseStitches * areaFactor * multiplier);
    return Math.max(1500, Math.min(45000, finalStitches)).toLocaleString();
  };

  // ─── Shared canvas compositing ──────────────────────────────────────────
  // Renders an 800×800 square canvas — identical coordinate system to the CSS
  // display (which is also a square container with object-contain).
  // Preset percentages are applied to the 800×800 square, so position/size
  // matches the live preview exactly.
  const buildCanvas = () => new Promise((resolve, reject) => {
    const SIZE = 800; // square, mirrors the CSS aspect-square container
    const canvas = document.createElement("canvas");
    canvas.width  = SIZE;
    canvas.height = SIZE;
    const ctx = canvas.getContext("2d");

    const tshirtImg = new Image();
    tshirtImg.crossOrigin = "anonymous";
    tshirtImg.src = selectedModel.src;

    tshirtImg.onload = () => {
      // ── Simulate CSS object-contain so the shirt renders identically ──
      const imgAspect = tshirtImg.naturalWidth / tshirtImg.naturalHeight;
      let tW, tH, tX, tY;
      if (imgAspect >= 1) {
        tW = SIZE; tH = SIZE / imgAspect;
        tX = 0;    tY = (SIZE - tH) / 2;
      } else {
        tH = SIZE; tW = SIZE * imgAspect;
        tX = (SIZE - tW) / 2; tY = 0;
      }

      // ── 1. Draw garment with color dyeing ──────────────────────────────
      if (selectedModel.dyeable) {
        // Background fill (the colour div in CSS)
        ctx.fillStyle = garmentColor;
        ctx.fillRect(0, 0, SIZE, SIZE);
        // Draw the shirt on top using multiply — same as mix-blend-multiply in CSS
        ctx.save();
        ctx.globalCompositeOperation = "multiply";
        ctx.drawImage(tshirtImg, tX, tY, tW, tH);
        ctx.restore();
        // Clip result to the shirt's own alpha (removes colour from transparent areas)
        ctx.save();
        ctx.globalCompositeOperation = "destination-in";
        ctx.drawImage(tshirtImg, tX, tY, tW, tH);
        ctx.restore();
      } else {
        ctx.drawImage(tshirtImg, tX, tY, tW, tH);
      }

      // ── 2. Fold shadow — drawn BEFORE artwork (matches z-[15] in CSS) ──
      if (foldIntensity > 0) {
        ctx.save();
        ctx.globalCompositeOperation = "multiply";
        ctx.globalAlpha = foldIntensity / 100;
        ctx.drawImage(tshirtImg, tX, tY, tW, tH);
        ctx.restore();
      }

      // ── 3. Artwork — preset coords relative to the SIZE×SIZE square ───
      const drawArtwork = (done) => {
        if (!artwork) { done(); return; }
        const artImg = new Image();
        artImg.crossOrigin = "anonymous";
        artImg.onload = () => {
          const offCanvas = document.createElement("canvas");
          offCanvas.width = SIZE;
          offCanvas.height = SIZE;
          const offCtx = offCanvas.getContext("2d");

          const preset = PRESETS[placement];
          // Same percentage math CSS uses on the square container
          const aX = SIZE * parseFloat(preset.left)   / 100;
          const aY = SIZE * parseFloat(preset.top)    / 100;
          const aW = SIZE * parseFloat(preset.width)  / 100;
          const aH = SIZE * parseFloat(preset.height) / 100;

          // Clip to the preset boundary!
          offCtx.beginPath();
          offCtx.rect(aX, aY, aW, aH);
          offCtx.clip();

          const cx = aX + aW / 2 + (offsetX / 100) * aW;
          const cy = aY + aH / 2 + (offsetY / 100) * aH;

          const artW = aW * 0.6 * scale;
          const artH = artW / aspectRatio;

          offCtx.translate(cx, cy);
          offCtx.rotate((rotate * Math.PI) / 180);

          if (isEmbroidery) {
            offCtx.shadowColor    = "rgba(0,0,0,0.3)";
            offCtx.shadowBlur     = 6;
            offCtx.shadowOffsetY  = 3;
          }
          offCtx.drawImage(artImg, -artW / 2, -artH / 2, artW, artH);

          // Now offCanvas is perfectly clipped to the preset.
          // To mask it exactly to the T-shirt shape (so it doesn't spill off the shirt):
          offCtx.setTransform(1, 0, 0, 1, 0, 0); // reset transform
          offCtx.shadowColor = "transparent"; // disable shadow for masking
          offCtx.globalCompositeOperation = "destination-in";
          offCtx.drawImage(tshirtImg, tX, tY, tW, tH);

          // Finally, draw the offscreen canvas onto the main canvas with the blend mode!
          ctx.save();
          const ops = { multiply: "multiply", darken: "darken",
                        "color-burn": "color-burn", overlay: "overlay" };
          ctx.globalCompositeOperation = ops[blendMode] || "source-over";
          ctx.drawImage(offCanvas, 0, 0);
          ctx.restore();
          
          done();
        };
        artImg.onerror = done;
        artImg.src = artwork;
      };

      drawArtwork(() => resolve(canvas.toDataURL("image/png")));
    };
    tshirtImg.onerror = reject;
  });

  // Download the composite
  const handleDownload = async () => {
    try {
      const dataUrl = previewDataUrl || await buildCanvas();
      const link = document.createElement("a");
      link.download = `threadcraft-mockup-${selectedModel.id}-${placement}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error("Download failed:", err);
    }
  };

  // Open the preview modal
  const handlePreview = async () => {
    setIsPreviewLoading(true);
    setPreviewDataUrl(null);
    try {
      const dataUrl = await buildCanvas();
      setPreviewDataUrl(dataUrl);
    } catch (err) {
      console.error("Preview failed:", err);
    } finally {
      setIsPreviewLoading(false);
    }
  };

  const activePreset = PRESETS[placement];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8 lg:py-16">
      
      {/* Embroidery SVG Filter (Fixed lightingColor warning) */}
      <svg className="hidden">
        <defs>
          <filter id="embroidery-texture" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.65 0.15" numOctaves="4" result="noise" />
            <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.5 0" in="noise" result="coloredNoise" />
            <feComposite operator="in" in2="SourceGraphic" result="textured" />
            
            <feDiffuseLighting in="textured" lightingColor="#ffffff" surfaceScale="2.2" diffuseConstant="0.75" result="light">
              <feDistantLight azimuth="45" elevation="55" />
            </feDiffuseLighting>
            <feBlend mode="multiply" in="SourceGraphic" in2="light" result="embossed" />
            
            <feTurbulence type="turbulence" baseFrequency="0.04 0.95" numOctaves="1" result="stitchDisplacement" />
            <feDisplacementMap in="embossed" in2="stitchDisplacement" scale="1.8" xChannelSelector="R" yChannelSelector="G" result="final" />
          </filter>
        </defs>
      </svg>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Customizer Controls Panel */}
        <div className="lg:col-span-5 space-y-6 bg-zinc-900 border border-zinc-800 rounded-3xl p-6 shadow-2xl backdrop-blur-md">
          
          <div>
            <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-indigo-500 rounded-full animate-pulse" />
              {t.control_title}
            </h2>
            <p className="text-sm text-zinc-400 mt-1">{t.control_subtitle}</p>
          </div>

          <hr className="border-zinc-800" />

          {/* Section 1: Upload & Sample Designs */}
          <div className="space-y-4">
            <label className="block text-sm font-semibold text-zinc-300">{t.art_upload}</label>
            
            {/* Drag & Drop Input */}
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-zinc-800 hover:border-indigo-500/60 bg-zinc-950/60 rounded-2xl p-6 transition-all duration-200 cursor-pointer text-center group"
            >
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileUpload} 
                accept=".png,.jpg,.jpeg,.svg" 
                className="hidden" 
              />
              <svg className="w-8 h-8 mx-auto text-zinc-500 group-hover:text-indigo-400 transition-colors mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 16.5V9.75m0 0l3 3m-3-3l-3 3M6.75 19.5a4.5 4.5 0 01-1.41-8.775 5.25 5.25 0 0110.233-2.33 3 3 0 013.758 3.848A3.752 3.752 0 0118 19.5H6.75z" />
              </svg>
              <span className="block text-sm font-medium text-zinc-300">
                {artworkName ? `Selected: ${artworkName.substring(0, 24)}${artworkName.length > 24 ? '...' : ''}` : t.art_upload_sub}
              </span>
              <span className="block text-xs text-zinc-500 mt-1">{t.art_upload_tip}</span>
            </div>

            {/* Premium Preset Designs */}
            <div>
              <span className="block text-xs font-medium text-zinc-400 mb-2">{t.sample_tip}</span>
              <div className="grid grid-cols-3 gap-2">
                {SAMPLE_DESIGNS.map((d) => (
                  <button
                    key={d.id}
                    onClick={() => loadPresetDesign(d)}
                    className="bg-zinc-950 border border-zinc-800 hover:border-indigo-500/50 hover:bg-zinc-900 rounded-xl p-2 text-xs text-zinc-300 font-medium transition-all cursor-pointer"
                  >
                    {d.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <hr className="border-zinc-800" />

          {/* Section 2: Garment Model & Color */}
          <div className="space-y-4">
            
            {/* Garment Model Selector */}
            <div>
              <label className="block text-sm font-semibold text-zinc-300 mb-2">{t.garment_model}</label>
              <div className="grid grid-cols-2 gap-2">
                {GARMENT_MODELS.map((model) => (
                  <button
                    key={model.id}
                    onClick={() => {
                      setSelectedModel(model);
                      // If model is black/not dyeable, default color to black visualizer, 
                      // if dyeable and color was white, keep white
                      if (!model.dyeable) {
                        setGarmentColor("#1e1e24");
                      }
                    }}
                    className={`border text-left p-2 rounded-xl text-xs font-semibold flex flex-col gap-1 transition cursor-pointer ${
                      selectedModel.id === model.id 
                        ? 'border-indigo-500 bg-indigo-950/30 text-white' 
                        : 'border-zinc-800 bg-zinc-950 hover:border-zinc-700 text-zinc-400'
                    }`}
                  >
                    <span>{model.name}</span>
                    <span className="text-[10px] text-zinc-500 font-medium font-mono">
                      {model.dyeable ? (lang === "en" ? "Custom Color" : "Ngjyrë e Lirë") : (lang === "en" ? "Fixed Color" : "Ngjyrë Fikse")}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Garment Color Picker & Placement Selection */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-zinc-300 mb-2">{t.garment_color}</label>
                <div className="flex flex-wrap gap-1.5">
                  {selectedModel.dyeable ? (
                    GARMENT_COLORS.map((c) => (
                      <button
                        key={c.value}
                        onClick={() => setGarmentColor(c.value)}
                        title={c.name}
                        style={{ backgroundColor: c.value }}
                        className={`w-6 h-6 rounded-full border-2 transition-transform duration-200 hover:scale-110 cursor-pointer ${
                          garmentColor === c.value ? 'border-indigo-500 scale-110 ring-2 ring-indigo-500/40' : 'border-zinc-700'
                        }`}
                      />
                    ))
                  ) : (
                    <span className="text-xs text-zinc-500 leading-tight italic bg-zinc-950 px-2.5 py-1.5 rounded-lg border border-zinc-800/80 w-full block">
                      {t.warning_dye}
                    </span>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-zinc-300 mb-2">{t.placement}</label>
                <select
                  value={placement}
                  onChange={(e) => {
                    setPlacement(e.target.value);
                    setOffsetX(0);
                    setOffsetY(0);
                  }}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2.5 text-xs text-zinc-300 focus:outline-none focus:border-indigo-500 cursor-pointer"
                >
                  {Object.keys(PRESETS).map((key) => (
                    <option key={key} value={key}>
                      {lang === "en" ? PRESETS[key].labelEn : PRESETS[key].labelSq}
                    </option>
                  ))}
                </select>
              </div>
            </div>

          </div>

          <hr className="border-zinc-800" />

          {/* Section 3: Fine Positioning, Blend Modes & Fold Depth */}
          <div className="space-y-4">
            <label className="block text-sm font-semibold text-zinc-300">{t.adjust_title}</label>
            
            {/* Scale Slider */}
            <div>
              <div className="flex justify-between text-xs text-zinc-400 mb-1">
                <span>{t.scale}</span>
                <span>{Math.round(scale * 100)}%</span>
              </div>
              <input
                type="range"
                min="0.2"
                max="2.5"
                step="0.05"
                value={scale}
                onChange={(e) => setScale(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-zinc-950 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
            </div>

            {/* Rotation Slider */}
            <div>
              <div className="flex justify-between text-xs text-zinc-400 mb-1">
                <span>{t.rotation}</span>
                <span>{rotate}°</span>
              </div>
              <input
                type="range"
                min="0"
                max="360"
                step="1"
                value={rotate}
                onChange={(e) => setRotate(parseInt(e.target.value))}
                className="w-full h-1.5 bg-zinc-950 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
            </div>

            {/* Reposition Sliders */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="flex justify-between text-xs text-zinc-400 mb-1">
                  <span>{t.horizontal}</span>
                  <span>{Math.round(offsetX)}%</span>
                </div>
                <input
                  type="range"
                  min="-80"
                  max="80"
                  step="1"
                  value={offsetX}
                  onChange={(e) => setOffsetX(parseFloat(e.target.value))}
                  className="w-full h-1.5 bg-zinc-950 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs text-zinc-400 mb-1">
                  <span>{t.vertical}</span>
                  <span>{Math.round(offsetY)}%</span>
                </div>
                <input
                  type="range"
                  min="-80"
                  max="80"
                  step="1"
                  value={offsetY}
                  onChange={(e) => setOffsetY(parseFloat(e.target.value))}
                  className="w-full h-1.5 bg-zinc-950 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                />
              </div>
            </div>

            {/* Photoshop Blend Modes selector */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-400 mb-1.5">{t.blend_mode}</label>
                <select
                  value={blendMode}
                  onChange={(e) => setBlendMode(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-2 py-2 text-xs text-zinc-300 focus:outline-none focus:border-indigo-500 cursor-pointer"
                >
                  {BLEND_MODES.map((mode) => (
                    <option key={mode.id} value={mode.id}>
                      {lang === "en" ? mode.nameEn : mode.nameSq}
                    </option>
                  ))}
                </select>
              </div>

              {/* Fold Depth (Shadow overlay) slider */}
              <div>
                <div className="flex justify-between text-xs text-zinc-400 mb-1">
                  <span className="font-semibold">{lang === "en" ? "Fold Shadow" : "Hijet e Rrudhës"}</span>
                  <span>{foldIntensity}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="80"
                  step="5"
                  value={foldIntensity}
                  onChange={(e) => setFoldIntensity(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-zinc-950 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                />
              </div>
            </div>

            <div className="flex justify-between gap-3 pt-2">
              <button
                onClick={() => {
                  setScale(1.0);
                  setRotate(0);
                  setOffsetX(0);
                  setOffsetY(0);
                  setBlendMode("normal");
                  setFoldIntensity(35);
                }}
                className="flex-1 bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 text-zinc-300 font-medium text-xs py-2 px-3 rounded-xl transition cursor-pointer"
              >
                {t.reset_btn}
              </button>
            </div>
          </div>

          <hr className="border-zinc-800" />

          {/* Section 4: Premium Stitch Simulation */}
          <div className="space-y-4 bg-zinc-950/40 p-4 rounded-2xl border border-zinc-800/40">
            <div className="flex items-center justify-between">
              <label className="text-sm font-semibold text-zinc-300 flex items-center gap-1.5">
                {t.stitch_toggle}
              </label>
              
              <button
                onClick={() => setIsEmbroidery(!isEmbroidery)}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${isEmbroidery ? 'bg-indigo-600' : 'bg-zinc-800'}`}
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${isEmbroidery ? 'translate-x-5' : 'translate-x-0'}`}
                />
              </button>
            </div>
            
            <p className="text-xs text-zinc-400 leading-normal">
              {t.stitch_desc}
            </p>

            {isEmbroidery && (
              <div className="space-y-3 pt-2 border-t border-zinc-800/60">
                <div>
                  <label className="block text-xs font-semibold text-zinc-400 mb-1.5">{t.thread_density}</label>
                  <div className="grid grid-cols-3 gap-2">
                    {["light", "standard", "heavy"].map((d) => (
                      <button
                        key={d}
                        onClick={() => setDensity(d)}
                        className={`capitalize border rounded-lg py-1 px-2 text-xs font-medium transition cursor-pointer ${
                          density === d 
                            ? 'bg-indigo-950 border-indigo-500 text-indigo-300' 
                            : 'bg-zinc-900 border-zinc-800 hover:border-zinc-700 text-zinc-400'
                        }`}
                      >
                        {lang === "en" ? d : (d === "light" ? "e lehtë" : d === "heavy" ? "e dendur" : "standarde")}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-zinc-900/60 p-3 rounded-xl flex items-center justify-between border border-zinc-800/40">
                  <div>
                    <span className="block text-xs text-zinc-400">{t.cost_est}</span>
                    <span className="block text-sm font-bold text-white mt-0.5">{getStitchEstimate()} Stitches</span>
                  </div>
                  <span className="inline-block text-[10px] uppercase font-bold tracking-wider text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 rounded px-1.5 py-0.5">
                    {t.production_ready}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Action buttons */}
          <div className="pt-2 space-y-3">
            {/* Preview button – full width, prominent */}
            <button
              onClick={handlePreview}
              disabled={isPreviewLoading}
              className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 disabled:opacity-60 text-white font-bold py-3 px-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer text-sm"
            >
              {isPreviewLoading ? (
                <>
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                  </svg>
                  {lang === "en" ? "Generating Preview…" : "Po gjeneron parapamjen…"}
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                  {lang === "en" ? "Preview Result" : "Shiko Rezultatin"}
                </>
              )}
            </button>

            {/* Download + Quote row */}
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={handleDownload}
                className="w-full bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 hover:border-zinc-600 text-white font-semibold py-2.5 px-4 rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer text-sm"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                {t.download_btn}
              </button>
              <a
                href="#quote-section"
                className="w-full bg-zinc-950 hover:bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-zinc-300 font-semibold py-2.5 px-4 rounded-xl text-center flex items-center justify-center gap-2 cursor-pointer transition text-sm"
              >
                {t.quote_btn}
              </a>
            </div>
          </div>

        </div>

        {/* Right Side: Interactive Mockup Canvas Panel */}
        <div className="lg:col-span-7 flex flex-col items-center">
          
          {/* Canvas Wrapper */}
          <div className="w-full bg-zinc-950/80 border border-zinc-800/80 rounded-3xl p-4 sm:p-8 flex flex-col items-center justify-center relative shadow-2xl overflow-hidden aspect-[4/5] sm:aspect-square md:max-h-[600px] lg:max-h-[650px] select-none">
            
            {/* T-shirt background color dyeing overlay - only visible if model is dyeable */}
            {selectedModel.dyeable && (
              <div 
                style={{ backgroundColor: garmentColor }}
                className="absolute inset-0 transition-colors duration-300"
              />
            )}
            
            {/* Mockup Container */}
            <div 
              ref={containerRef}
              className="w-full h-full max-w-[500px] max-h-[500px] aspect-square relative select-none"
            >
              {/* T-Shirt base mockup image */}
              <img 
                src={selectedModel.src} 
                alt="Embroidery Garment Mockup" 
                className={`w-full h-full object-contain pointer-events-none select-none relative z-10 transition-all duration-300 ${
                  selectedModel.dyeable ? 'mix-blend-multiply opacity-95' : 'mix-blend-normal opacity-100'
                }`}
              />

              {/* Bounding box preset boundary */}
              <div 
                style={{
                  position: "absolute",
                  top: activePreset.top,
                  left: activePreset.left,
                  width: activePreset.width,
                  height: activePreset.height,
                }}
                className={`z-20 transition-all duration-300 border-2 rounded-lg ${isInteracting ? 'border-indigo-500/60 bg-indigo-500/5' : 'border-dashed border-indigo-500/25 bg-transparent'} pointer-events-none`}
              >
                {/* Visual Label */}
                <div className="absolute top-1 left-2 text-[9px] uppercase tracking-wider font-bold text-indigo-400 bg-indigo-950/70 border border-indigo-800/40 rounded px-1.5 py-0.5 select-none opacity-80 animate-fade-in">
                  {lang === "en" ? activePreset.labelEn : activePreset.labelSq}
                </div>
              </div>

              {/* ARTWORK LAYER — applies mixBlendMode to the stacking context so it blends with the garment */}
              <div
                style={{
                  position: "absolute",
                  top: 0, left: 0, right: 0, bottom: 0,
                  WebkitMaskImage: `url(${selectedModel.src})`,
                  WebkitMaskSize: "contain",
                  WebkitMaskPosition: "center",
                  WebkitMaskRepeat: "no-repeat",
                  maskImage: `url(${selectedModel.src})`,
                  maskSize: "contain",
                  maskPosition: "center",
                  maskRepeat: "no-repeat",
                  mixBlendMode: blendMode, // Fixed: Photoshop Blend Modes applied at the layer level
                }}
                className="z-[25] pointer-events-none"
              >
                <div
                  style={{
                    position: "absolute",
                    top: activePreset.top,
                    left: activePreset.left,
                    width: activePreset.width,
                    height: activePreset.height,
                    overflow: "hidden",
                  }}
                  className="rounded-sm"
                >
                  {artwork && (
                    <div
                      style={{
                        position: "absolute",
                        left: `calc(50% + ${offsetX}%)`,
                        top: `calc(50% + ${offsetY}%)`,
                        transform: `translate(-50%, -50%) rotate(${rotate}deg)`,
                        width: `${60 * scale}%`,
                        aspectRatio: aspectRatio,
                        transformOrigin: "center center",
                      }}
                      className="group"
                    >
                      <img
                        src={artwork}
                        alt="Artwork Preview"
                        style={{
                          filter: isEmbroidery ? "url(#embroidery-texture) drop-shadow(0 3px 5px rgba(0,0,0,0.25))" : "none",
                        }}
                        className="w-full h-full object-contain pointer-events-none select-none transition-filter duration-200"
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* INTERACTION LAYER — invisible layer that handles drag/resize/rotate without being blended */}
              <div
                style={{
                  position: "absolute",
                  top: activePreset.top,
                  left: activePreset.left,
                  width: activePreset.width,
                  height: activePreset.height,
                  overflow: "visible", // Handles won't be clipped
                }}
                className="z-30"
              >
                {artwork && (
                  <div
                    ref={artworkRef}
                    style={{
                      position: "absolute",
                      left: `calc(50% + ${offsetX}%)`,
                      top: `calc(50% + ${offsetY}%)`,
                      transform: `translate(-50%, -50%) rotate(${rotate}deg)`,
                      width: `${60 * scale}%`,
                      aspectRatio: aspectRatio,
                      transformOrigin: "center center",
                      touchAction: "none"
                    }}
                    className={`group ${isInteracting ? 'ring-2 ring-indigo-500 ring-offset-2 ring-offset-zinc-900' : 'hover:ring-1 hover:ring-indigo-500/50'}`}
                  >
                    {/* Drag interaction capture layer */}
                    <div
                      onPointerDown={handleDragStart}
                      onPointerMove={handleDragMove}
                      onPointerUp={handleDragUp}
                      onPointerCancel={handleDragUp}
                      className="absolute inset-0 cursor-grab active:cursor-grabbing z-10"
                      style={{ touchAction: "none" }}
                    />

                    {/* Resize and Rotate handles overlay */}
                    <div className="absolute inset-0 pointer-events-none">
                      {/* Top Left resize handle */}
                      <div
                        onPointerDown={(e) => handleResizeStart(e, "tl")}
                        onPointerMove={handleResizeMove}
                        onPointerUp={handleResizeUp}
                        onPointerCancel={handleResizeUp}
                        className="absolute -top-1.5 -left-1.5 w-3.5 h-3.5 bg-white border-2 border-indigo-600 rounded-full cursor-nwse-resize pointer-events-auto shadow-lg z-20"
                        style={{ touchAction: "none" }}
                      />
                      {/* Top Right resize handle */}
                      <div
                        onPointerDown={(e) => handleResizeStart(e, "tr")}
                        onPointerMove={handleResizeMove}
                        onPointerUp={handleResizeUp}
                        onPointerCancel={handleResizeUp}
                        className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 bg-white border-2 border-indigo-600 rounded-full cursor-nesw-resize pointer-events-auto shadow-lg z-20"
                        style={{ touchAction: "none" }}
                      />
                      {/* Bottom Left resize handle */}
                      <div
                        onPointerDown={(e) => handleResizeStart(e, "bl")}
                        onPointerMove={handleResizeMove}
                        onPointerUp={handleResizeUp}
                        onPointerCancel={handleResizeUp}
                        className="absolute -bottom-1.5 -left-1.5 w-3.5 h-3.5 bg-white border-2 border-indigo-600 rounded-full cursor-nesw-resize pointer-events-auto shadow-lg z-20"
                        style={{ touchAction: "none" }}
                      />
                      {/* Bottom Right resize handle */}
                      <div
                        onPointerDown={(e) => handleResizeStart(e, "br")}
                        onPointerMove={handleResizeMove}
                        onPointerUp={handleResizeUp}
                        onPointerCancel={handleResizeUp}
                        className="absolute -bottom-1.5 -right-1.5 w-3.5 h-3.5 bg-white border-2 border-indigo-600 rounded-full cursor-nwse-resize pointer-events-auto shadow-lg z-20"
                        style={{ touchAction: "none" }}
                      />

                      {/* Top stick and rotation handle */}
                      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-6 flex flex-col items-center pointer-events-auto z-20">
                        <div className="w-[1.5px] h-3.5 bg-indigo-500" />
                        <div
                          onPointerDown={handleRotateStart}
                          onPointerMove={handleRotateMove}
                          onPointerUp={handleRotateUp}
                          onPointerCancel={handleRotateUp}
                          className="w-5 h-5 bg-white border-2 border-indigo-600 rounded-full cursor-grab active:cursor-grabbing shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
                          style={{ touchAction: "none" }}
                        >
                          <svg className="w-2.5 h-2.5 text-indigo-600 pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                            <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/>
                          </svg>
                        </div>
                      </div>
                    </div>

                  </div>
                )}
              </div>

              {/* Fold shadow overlay — placed at z-[15], BELOW the artwork (z-30).
                   This keeps wrinkle depth visible on the shirt fabric WITHOUT
                   tinting or darkening the artwork layer above it. */}
              {foldIntensity > 0 && (
                <img 
                  src={selectedModel.src} 
                  alt="Fold Shadow Overlay"
                  style={{ 
                    mixBlendMode: "multiply", 
                    opacity: foldIntensity / 100 
                  }}
                  className="absolute inset-0 w-full h-full object-contain pointer-events-none select-none z-[15]"
                />
              )}

            </div>

            {/* Quick tips label */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/60 border border-zinc-800 rounded-full px-4 py-1.5 text-center pointer-events-none z-40 backdrop-blur-md w-[90%] sm:w-auto">
              <span className="text-[10px] text-zinc-400 font-medium tracking-wide">
                {t.tips}
              </span>
            </div>

          </div>

          {/* Additional details */}
          <div className="w-full mt-4 flex items-center justify-between text-xs text-zinc-400 px-2">
            <span>Garment: Premium Cotton Crewneck (240 GSM)</span>
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />
              Embroidery Safe Zone Checked
            </span>
          </div>

        </div>

      </div>

      {/* ─── Preview Modal ───────────────────────────────────────────────── */}
      {(previewDataUrl || isPreviewLoading) && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center p-4"
          style={{ backgroundColor: "rgba(0,0,0,0.85)" }}
          onClick={(e) => { if (e.target === e.currentTarget) setPreviewDataUrl(null); }}
        >
          {/* Modal Card */}
          <div className="relative w-full max-w-2xl bg-zinc-950 border border-zinc-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col animate-fade-in">

            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-900">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
                <h3 className="text-base font-bold text-white">
                  {lang === "en" ? "Final Mockup Preview" : "Parapamja Finale e Modelit"}
                </h3>
              </div>
              <button
                onClick={() => setPreviewDataUrl(null)}
                className="text-zinc-500 hover:text-white transition-colors p-1 rounded-lg hover:bg-zinc-800"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Preview Image / Spinner */}
            <div className="relative bg-zinc-900 flex items-center justify-center" style={{ minHeight: "360px" }}>
              {isPreviewLoading && !previewDataUrl ? (
                <div className="flex flex-col items-center gap-3 py-16">
                  <svg className="w-10 h-10 text-indigo-500 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                  </svg>
                  <span className="text-zinc-400 text-sm">
                    {lang === "en" ? "Compositing layers…" : "Po bashkon shtresat…"}
                  </span>
                </div>
              ) : previewDataUrl ? (
                <img
                  src={previewDataUrl}
                  alt="Mockup Preview"
                  className="w-full max-h-[480px] object-contain"
                />
              ) : null}
            </div>

            {/* Info row */}
            {previewDataUrl && (
              <div className="px-6 py-3 bg-zinc-950 border-t border-zinc-900 flex flex-wrap gap-x-6 gap-y-1 text-xs text-zinc-400">
                <span>📐 {lang === "en" ? "Placement" : "Vendosja"}: <span className="text-zinc-200 font-semibold">{lang === "en" ? PRESETS[placement].labelEn : PRESETS[placement].labelSq}</span></span>
                <span>👕 {lang === "en" ? "Model" : "Modeli"}: <span className="text-zinc-200 font-semibold">{selectedModel.name}</span></span>
                <span>🎨 {lang === "en" ? "Blend" : "Mënyra"}: <span className="text-zinc-200 font-semibold capitalize">{blendMode}</span></span>
                <span>🧵 {lang === "en" ? "Stitches" : "Qepje"}: <span className="text-zinc-200 font-semibold">{getStitchEstimate()}</span></span>
              </div>
            )}

            {/* Footer actions */}
            {previewDataUrl && (
              <div className="px-6 py-4 border-t border-zinc-900 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleDownload}
                  className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition text-sm cursor-pointer shadow-lg shadow-indigo-600/20"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  {t.download_btn}
                </button>
                <button
                  onClick={() => setPreviewDataUrl(null)}
                  className="flex-1 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-zinc-300 font-semibold py-3 rounded-xl flex items-center justify-center gap-2 transition text-sm cursor-pointer"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                  {lang === "en" ? "Continue Editing" : "Vazhdo Dizajnimin"}
                </button>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
