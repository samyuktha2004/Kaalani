
import React from 'react';

interface ShoeStencilProps {
  fabricImage: string | null;
  mockupImage: string | null;
  isArtisan: boolean;
  hasUploaded: boolean;
}

const ShoeStencil: React.FC<ShoeStencilProps> = ({ fabricImage, mockupImage, isArtisan, hasUploaded }) => {
  const accentColor = isArtisan ? "#B8860B" : "#B80F0A";
  const bgColor = isArtisan ? "#1A1A1A" : "#F3F3F3"; 
  const gridColor = isArtisan ? "rgba(184, 134, 11, 0.1)" : "transparent";

  // TECHNICAL COORDINATES: EXPLODED PATTERN PIECES (Artisan View)
  const patternVamp = "M100,100 C100,100 180,80 280,95 L320,165 L110,175 Z";
  const patternSide = "M350,70 C450,45 680,45 760,70 L750,185 L360,185 Z";
  const patternHeel = "M100,220 C140,215 170,215 170,220 L160,320 L105,320 Z";

  return (
    <div 
      className="relative w-full aspect-[4/3] rounded-xl overflow-hidden border border-black/10 shadow-2xl transition-all duration-1000"
      style={{ backgroundColor: bgColor }}
    >
      {/* Drafting Board Grid (Always visible in Artisan Mode) */}
      <div 
        className="absolute inset-0 pointer-events-none transition-opacity duration-700" 
        style={{ 
          backgroundImage: `linear-gradient(${gridColor} 1px, transparent 1px), linear-gradient(90deg, ${gridColor} 1px, transparent 1px)`, 
          backgroundSize: '40px 40px',
          opacity: isArtisan ? 1 : 0
        }} 
      />

      {/* USER SIDE: HIGH-FIDELITY MOCKUP */}
      {!isArtisan && (
        <div className="absolute inset-0 flex items-center justify-center p-8 transition-opacity duration-1000">
          {mockupImage ? (
            <div className="relative group animate-in fade-in zoom-in-95 duration-1000">
              <img 
                src={mockupImage} 
                alt="High-Fidelity Heirloom Mockup" 
                className="w-full h-full object-contain rounded-lg shadow-2xl border border-white/20"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
            </div>
          ) : (
             hasUploaded ? (
               <div className="text-center space-y-6">
                 <div className="w-24 h-24 border-4 border-heritageRed border-t-transparent rounded-full animate-spin mx-auto" />
                 <p className="font-artisan text-[10px] text-heritageRed uppercase tracking-[0.5em] animate-pulse">
                   Fabricating Studio Mockup...
                 </p>
               </div>
             ) : (
               <div className="text-center opacity-20">
                 <svg className="w-48 h-48 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                 </svg>
                 <p className="font-heritage text-xl mt-4">Awaiting Heirloom Upload</p>
               </div>
             )
          )}
        </div>
      )}

      {/* ARTISAN SIDE: TECHNICAL BLUEPRINT */}
      <svg viewBox="0 0 800 600" className={`absolute inset-0 w-full h-full pointer-events-none font-artisan transition-opacity duration-700 ${isArtisan ? 'opacity-100' : 'opacity-0'}`}>
        <defs>
          <clipPath id="exploded-patterns-clip">
            <path d={patternVamp} />
            <path d={patternSide} />
            <path d={patternHeel} />
          </clipPath>
          
          <linearGradient id="grainline-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#B8860B" stopOpacity="0" />
            <stop offset="50%" stopColor="#B8860B" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#B8860B" stopOpacity="0" />
          </linearGradient>
        </defs>

        <g className="transition-all duration-700">
          {hasUploaded && fabricImage && (
            <image
              href={fabricImage}
              width="100%"
              height="100%"
              preserveAspectRatio="xMidYMid slice"
              clipPath="url(#exploded-patterns-clip)"
              className="brightness-90 contrast-125"
            />
          )}
          
          <g fill="none" stroke={accentColor} strokeWidth="1.5">
            <path d={patternVamp} />
            <path d={patternSide} />
            <path d={patternHeel} />
          </g>
          
          <g clipPath="url(#exploded-patterns-clip)">
            <line x1="0" y1="125" x2="800" y2="125" stroke="url(#grainline-grad)" strokeWidth="2" strokeDasharray="12,6" />
            <line x1="0" y1="270" x2="800" y2="270" stroke="url(#grainline-grad)" strokeWidth="2" strokeDasharray="12,6" />
          </g>

          <g fill={accentColor} fontSize="10" fontWeight="bold" className="uppercase tracking-[0.4em] opacity-80">
            <text x="110" y="90">VAMP_CUT_P01</text>
            <text x="370" y="60">SIDE_PANEL_P02</text>
            <text x="110" y="210">HEEL_COUNTER_P03</text>
          </g>
        </g>
      </svg>
      
      {/* Dynamic HUD Indicators */}
      <div className="absolute top-6 left-6 flex flex-col space-y-2 z-30">
        <div className={`px-4 py-2.5 rounded-sm text-[10px] font-artisan border uppercase tracking-[0.4em] flex items-center space-x-3 backdrop-blur-lg shadow-2xl transition-all ${isArtisan ? 'bg-black/90 text-gold border-gold/40' : 'bg-white/95 text-heritageRed border-heritageRed/20'}`}>
          <div className={`w-2 h-2 rounded-full ${hasUploaded ? 'bg-green-500 animate-pulse' : 'bg-yellow-500'}`} />
          <span className="font-bold">{isArtisan ? 'SEC_6.3_BLUEPRINT_LOCKED' : 'LEGACY_MOCKUP_ACTIVE'}</span>
        </div>
      </div>

      <div className={`absolute bottom-6 right-6 font-artisan text-[9px] tracking-[0.6em] uppercase opacity-40 transition-colors duration-700 ${isArtisan ? 'text-white' : 'text-heritageRed'}`}>
        {isArtisan ? 'ENGINEERING_BLUEPRINT_V2.9' : 'STUDIO_MOCKUP_V3.1'}
      </div>
    </div>
  );
};

export default ShoeStencil;
