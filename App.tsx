
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { WeaveType, TextileAssessment, PatternCoordinates } from './types';
import { WEAVE_MATRIX } from './constants';
import { discoverTextile, generateHeirloomMockup } from './geminiService';
import ShoeStencil from './components/ShoeStencil';
import SafetyScan from './components/SafetyScan';

type Role = 'user' | 'artisan';

const App: React.FC = () => {
  const [role, setRole] = useState<Role>('user');
  const [hasUploaded, setHasUploaded] = useState(false);
  const [isSentToWorkshop, setIsSentToWorkshop] = useState(false);
  
  const [assessment, setAssessment] = useState<TextileAssessment>({
    id: 'KLN-HE-' + Math.floor(Math.random() * 9000 + 1000),
    weave: null,
    photoOxidized: false,
    notes: ''
  });

  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [mockupImage, setMockupImage] = useState<string | null>(null);
  const [aiData, setAiData] = useState<{
    heritageDescription: string;
    structuralAssessment: string;
    coordinates: PatternCoordinates[];
    detectedMotifs?: { name: string; meaning: string }[];
  } | null>(null);

  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      const base64 = event.target?.result as string;
      setUploadedImage(base64);
      setMockupImage(null); // Reset mockup for new upload
      setHasUploaded(true);
      analyzeImage(base64);
    };
    reader.readAsDataURL(file);
  };

  const analyzeImage = async (base64: string) => {
    setLoading(true);
    try {
      // Parallel processing for text discovery and image generation
      const [result, mockup] = await Promise.all([
        discoverTextile(base64),
        generateHeirloomMockup(base64)
      ]);
      
      const weaveMatch = Object.values(WeaveType).find(w => 
        w.toLowerCase().includes(result.weave.toLowerCase()) || 
        result.weave.toLowerCase().includes(w.toLowerCase())
      ) || WeaveType.Kanchipuram;

      setAssessment(prev => ({
        ...prev,
        weave: weaveMatch,
        photoOxidized: result.photoOxidized
      }));

      setAiData({
        heritageDescription: result.heritageDescription,
        structuralAssessment: result.structuralAssessment,
        coordinates: result.coordinates,
        detectedMotifs: result.motifs
      });
      
      setMockupImage(mockup);
    } catch (error) {
      console.error("Discovery error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSendToWorkshop = () => {
    setIsSentToWorkshop(true);
    setRole('artisan');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const profile = assessment.weave ? WEAVE_MATRIX[assessment.weave] : null;
  const isArtisan = role === 'artisan';

  return (
    <div className={`min-h-screen transition-all duration-700 ${isArtisan ? 'bg-charcoal text-ivory' : 'bg-ivory text-charcoal'}`}>
      {/* Navigation & Role Switcher */}
      <nav className={`fixed top-0 left-0 right-0 z-50 p-4 border-b ${isArtisan ? 'border-gold/20 bg-charcoal/80' : 'border-heritageRed/20 bg-ivory/80'} backdrop-blur-md`}>
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className={`w-3 h-3 rounded-full ${isArtisan ? 'bg-gold shadow-[0_0_10px_#B8860B]' : 'bg-heritageRed shadow-[0_0_10px_#B80F0A]'}`} />
            <h1 className="font-heritage text-lg tracking-[0.4em] uppercase">Kaalani Heritage</h1>
          </div>
          
          <div className="flex bg-black/5 p-1 rounded-full border border-black/10">
            <button 
              onClick={() => setRole('user')}
              className={`px-6 py-2 rounded-full text-[10px] font-artisan uppercase tracking-widest transition-all ${!isArtisan ? 'bg-heritageRed text-white shadow-xl' : 'text-gray-400 hover:text-charcoal'}`}
            >
              Concierge
            </button>
            <button 
              onClick={() => setRole('artisan')}
              className={`px-6 py-2 rounded-full text-[10px] font-artisan uppercase tracking-widest transition-all ${isArtisan ? 'bg-gold text-black shadow-xl' : 'text-gray-400 hover:text-ivory'}`}
            >
              Workshop
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto pt-28 pb-20 px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-20">
        
        {/* LEFT PANEL: Visualizer */}
        <section className="lg:col-span-7 space-y-10">
          <div className="sticky top-28">
            <div className="mb-8 flex justify-between items-end">
              <div>
                <h2 className={`font-heritage text-4xl mb-2 ${isArtisan ? 'text-gold' : 'text-heritageRed'}`}>
                  {isArtisan ? 'Technical Blueprint' : 'The Legacy Rendering'}
                </h2>
                <p className="font-artisan text-[11px] opacity-60 uppercase tracking-[0.4em]">
                  {isArtisan ? 'Sec_6.3 // Artisan_Orchestration' : 'Heirloom Visualization_Luxury_Grade'}
                </p>
              </div>
              
              {!isArtisan && (
                <button 
                  onClick={() => hasUploaded ? setHasUploaded(false) : fileInputRef.current?.click()}
                  className="px-6 py-3 rounded border border-heritageRed text-heritageRed font-artisan text-[10px] uppercase tracking-[0.2em] hover:bg-heritageRed hover:text-white transition-all shadow-sm"
                >
                  {hasUploaded ? 'Reset Material' : 'Upload Heirloom'}
                  <input type="file" ref={fileInputRef} onChange={handleFileUpload} className="hidden" accept="image/*" />
                </button>
              )}
            </div>

            <div className="relative">
              {loading && !mockupImage && (
                <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/40 backdrop-blur-md rounded-xl">
                  <div className="text-center space-y-4">
                    <div className="w-16 h-16 border-4 border-gold border-t-transparent rounded-full animate-spin mx-auto" />
                    <p className="font-artisan text-xs gold-text animate-pulse uppercase tracking-[0.5em]">Material Deconstruction & Generation...</p>
                  </div>
                </div>
              )}
              <ShoeStencil 
                fabricImage={uploadedImage} 
                mockupImage={mockupImage} 
                isArtisan={isArtisan} 
                hasUploaded={hasUploaded} 
              />
            </div>

            {hasUploaded && (
              <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className={`p-6 rounded border ${isArtisan ? 'bg-black/20 border-gold/20' : 'bg-white border-heritageRed/10 shadow-xl'}`}>
                  <label className="block text-[10px] font-artisan uppercase opacity-40 mb-3 tracking-widest">Master Weave</label>
                  <p className={`font-heritage text-2xl tracking-wide ${isArtisan ? 'text-gold' : 'text-heritageRed'}`}>
                    {assessment.weave || "Syncing..."}
                  </p>
                </div>
                <div className={`p-6 rounded border ${isArtisan ? 'bg-black/20 border-gold/20' : 'bg-white border-heritageRed/10 shadow-xl'}`}>
                  <label className="block text-[10px] font-artisan uppercase opacity-40 mb-3 tracking-widest">Integrity Score</label>
                  <p className={`font-artisan text-2xl font-bold ${isArtisan ? 'text-gold' : 'text-heritageRed'}`}>
                    {profile?.integrityScore}/10
                  </p>
                </div>
                <div className={`p-6 rounded border flex flex-col justify-center items-center ${assessment.photoOxidized ? 'bg-red-500/10 border-red-500/50' : 'bg-green-500/10 border-green-500/50'}`}>
                   <span className="text-[10px] font-artisan uppercase opacity-60 tracking-widest mb-1">Health Scan</span>
                   <span className={`font-artisan font-bold text-sm tracking-tighter ${assessment.photoOxidized ? 'text-red-500' : 'text-green-500'}`}>
                     {assessment.photoOxidized ? 'RED FLAG: OXIDIZED' : 'SAFE: PRESERVED'}
                   </span>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* RIGHT PANEL: Role-Specific Data */}
        <section className="lg:col-span-5 space-y-12">
          
          {!isArtisan ? (
            /* USER CONCIERGE VIEW */
            <div className="animate-in fade-in slide-in-from-right-12 duration-1000 space-y-12">
              <header className="space-y-6">
                <h3 className="font-heritage text-6xl text-heritageRed italic leading-[1.1] tracking-tighter">Heritage Discovery</h3>
                <p className="font-sans font-light text-xl text-charcoal/60 leading-relaxed border-l-2 border-heritageRed/20 pl-6">
                  {hasUploaded 
                    ? 'A digital lineage of your textile, deconstructed through material science and cultural reverence.' 
                    : 'Awaiting the ingestion of your heirloom to reveal its structural soul.'}
                </p>
              </header>

              {hasUploaded && aiData && (
                <div className="bg-heritageRed text-white p-10 rounded-lg shadow-2xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <svg className="w-20 h-20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L4.5 20.29L5.21 21L12 18L18.79 21L19.5 20.29L12 2Z" /></svg>
                  </div>
                  <h4 className="font-heritage text-[11px] uppercase tracking-[0.4em] mb-4 opacity-80">Safety Blessing</h4>
                  <p className="text-4xl font-heritage tracking-tight leading-none mb-4">
                    {assessment.photoOxidized ? 'Safety Net Active' : (profile && profile.integrityScore >= 7 ? 'Kaalani-Safe' : 'Reinforcement Required')}
                  </p>
                  <p className="text-[10px] font-artisan tracking-widest uppercase opacity-60">
                    Engineered Structural Score: {profile?.integrityScore}.0 / 10
                  </p>
                </div>
              )}

              <div className="space-y-8">
                <h4 className="font-heritage text-2xl border-b border-heritageRed/10 pb-4 tracking-widest">Story In Every Stitch</h4>
                <div className="prose prose-xl max-w-none">
                  {!hasUploaded ? (
                    <div className="p-20 border-2 border-dashed border-heritageRed/10 rounded-xl text-center opacity-20 italic font-heritage">
                      Awaiting Material Discovery...
                    </div>
                  ) : (
                    <div className="space-y-10">
                      <p className="font-heritage text-charcoal/80 leading-[1.8] text-2xl italic">
                        {aiData?.heritageDescription}
                      </p>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {(aiData?.detectedMotifs || profile?.motifs || []).map(m => (
                          <div key={m.name} className="p-4 bg-heritageRed/5 border border-heritageRed/10 rounded-sm">
                            <span className="block font-artisan font-bold text-heritageRed text-[10px] uppercase tracking-widest mb-1">{m.name}</span>
                            <span className="text-sm font-light leading-snug">{m.meaning}</span>
                          </div>
                        ))}
                      </div>
                      
                      {!isSentToWorkshop && (
                        <button 
                          onClick={handleSendToWorkshop}
                          className="w-full py-6 bg-heritageRed text-white font-artisan font-bold uppercase tracking-[0.4em] shadow-2xl hover:translate-y-[-4px] hover:shadow-red-500/20 transition-all active:scale-95 rounded-sm"
                        >
                          Transmit to Workshop
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            /* ARTISAN WORKSHOP VIEW */
            <div className="animate-in fade-in slide-in-from-right-12 duration-1000 space-y-12 font-artisan">
              <header className="flex justify-between items-end border-b border-gold/30 pb-8">
                <div>
                  <h3 className="text-4xl gold-text font-bold tracking-tighter uppercase mb-2">Artisan Workshop</h3>
                  <p className="text-[10px] opacity-50 tracking-[0.4em] uppercase">Master Pattern Maker Terminal_v2.7</p>
                </div>
                <div className="text-right">
                  <div className="bg-gold text-black font-bold px-4 py-2 rounded-sm text-[10px] uppercase tracking-widest shadow-lg">
                    Order_{assessment.id}
                  </div>
                </div>
              </header>

              <div className="space-y-10">
                {/* Safety Verdict - Section 4.2 */}
                <SafetyScan 
                  weave={assessment.weave} 
                  profile={profile} 
                  photoOxidized={assessment.photoOxidized} 
                  isVisible={isSentToWorkshop || isArtisan}
                />

                {/* Technical Profile Stats */}
                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-black/30 p-8 border border-white/5 rounded-lg shadow-2xl">
                    <p className="text-[9px] uppercase opacity-30 mb-3 tracking-widest">Verified GSM</p>
                    <p className="text-2xl gold-text font-bold tracking-tighter">{profile?.gsmRange}</p>
                  </div>
                  <div className="bg-black/30 p-8 border border-white/5 rounded-lg shadow-2xl">
                    <p className="text-[9px] uppercase opacity-30 mb-3 tracking-widest">Thread Count</p>
                    <p className="text-2xl gold-text font-bold tracking-tighter">{profile?.threadCountRange}</p>
                  </div>
                </div>

                {/* 6.3 Artisan Workflow Checklist */}
                <div className="bg-black/40 border border-gold/30 p-10 rounded-lg shadow-2xl">
                  <h4 className="text-[11px] gold-text font-bold mb-8 border-b border-gold/10 pb-3 uppercase tracking-[0.4em]">Sec 6.3 Manufacturing Checklist</h4>
                  <div className="space-y-5">
                    {[
                      { step: "1", text: "Material Ingestion & Traceability Logging" },
                      { step: "2", text: "AI-Assisted Motif Centering Verification" },
                      { step: "2.5", text: "CRITICAL: WARP/WEFT GRAINLINE ALIGNMENT", highlight: true },
                      { step: "3", text: "Zero-Waste Cutting Strategy Activation" },
                      { step: "4", text: "Edge Bonding & Zari Preservation" },
                      { step: "5", text: "Heritage Certification Labeling" }
                    ].map(s => (
                      <div key={s.step} className={`flex items-start space-x-6 p-4 rounded-lg transition-all ${s.highlight ? 'bg-gold/10 border border-gold/40' : 'hover:bg-white/5'}`}>
                        <div className={`w-6 h-6 border flex items-center justify-center text-[10px] flex-shrink-0 mt-1 ${s.highlight ? 'bg-gold text-black border-gold font-bold' : 'border-gold/30 gold-text'}`}>{s.step}</div>
                        <span className={`text-[14px] leading-snug tracking-tight ${s.highlight ? 'font-bold gold-text' : 'opacity-70'}`}>{s.text}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-8 bg-white/5 border border-white/10 rounded-lg">
                  <h4 className="text-[11px] gold-text font-bold mb-4 uppercase tracking-[0.3em]">Structural Directives</h4>
                  <p className="text-[12px] opacity-70 leading-relaxed font-light italic">
                    {aiData?.structuralAssessment || "Calculations pending final material sync..."}
                  </p>
                </div>
              </div>
            </div>
          )}
        </section>
      </main>

      {/* FOOTER STATUS BAR */}
      <footer className={`fixed bottom-0 left-0 right-0 p-4 text-[8px] font-artisan border-t transition-all z-50 ${isArtisan ? 'bg-black border-gold/10 text-gold/50' : 'bg-ivory border-black/5 text-charcoal/40'}`}>
        <div className="max-w-7xl mx-auto flex justify-between uppercase tracking-[0.4em]">
          <div className="flex items-center space-x-12">
            <span className="font-bold">Kaalani_Systems_Core_v3.2</span>
            <span className={`flex items-center space-x-3 ${loading ? 'animate-pulse text-heritageRed' : ''}`}>
               <span className={`w-1.5 h-1.5 rounded-full ${loading ? 'bg-heritageRed' : 'bg-green-500'}`} />
               <span>{loading ? 'Analyzing_Threads' : 'System_Ready'}</span>
            </span>
          </div>
          <div className="flex items-center space-x-12">
            <span>Entry: {assessment.id}</span>
            <span className="font-bold">{assessment.weave || 'Awaiting_Material'}</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
