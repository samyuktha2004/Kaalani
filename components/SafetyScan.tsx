
import React from 'react';
import { EngineeringProfile, WeaveType } from '../types';

interface SafetyScanProps {
  profile: EngineeringProfile | null;
  weave: WeaveType | null;
  photoOxidized: boolean;
  isVisible: boolean;
}

const SafetyScan: React.FC<SafetyScanProps> = ({ profile, weave, photoOxidized, isVisible }) => {
  if (!isVisible || !profile) return null;

  const isFragile = profile.integrityScore <= 4 || photoOxidized;

  const getRecipe = () => {
    if (photoOxidized) return {
      title: 'CRITICAL ALERT: AGE-RELATED DEGRADATION',
      desc: 'The heirloom exhibits photo-oxidation (chain-scission reactions). Immediate encapsulation required.',
      recipe: 'Prescribed: Full TPU Lamination (Section 4.3). Seal with water-based heat adhesive.'
    };
    if (profile.integrityScore <= 4) return {
      title: 'HIGH-RISK FRAGILE TEXTILE (SCORE ≤ 4)',
      desc: 'Inherent open weave structure (e.g., Jamdani) lacks structural stability for footwear tension.',
      recipe: 'Prescribed: TPU Lamination Recipe (Section 4.3). Apply to all components.'
    };
    if (profile.integrityScore <= 7) return {
      title: 'MODERATE-RISK TEXTILE (SCORE 5-7)',
      desc: 'Balanced integrity but requires directional support for high-flexion zones.',
      recipe: 'Prescribed: 200gsm Cotton-Canvas Backing. Use water-based adhesive (Section 4.3).'
    };
    return {
      title: 'STABLE HERITAGE TEXTILE',
      desc: 'High-integrity weave suitable for structural components.',
      recipe: 'Prescribed: Minimal reinforcement. Prioritize Zari sections for Heel Counter.'
    };
  };

  const recipe = getRecipe();

  return (
    <div className={`p-6 border-l-4 rounded-r-lg animate-in fade-in slide-in-from-top-4 duration-500 ${isFragile ? 'bg-red-950/20 border-red-500' : 'bg-green-950/20 border-green-500'} mb-8 shadow-inner`}>
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className={`font-heritage text-lg ${isFragile ? 'text-red-400' : 'text-green-400'}`}>
            {recipe.title}
          </h3>
          <p className="text-xs opacity-70 italic mt-1">{recipe.desc}</p>
        </div>
        <div className="text-right">
          <span className="block text-[8px] uppercase opacity-50 font-artisan tracking-tighter">Structural Integrity</span>
          <span className={`text-3xl font-bold font-artisan ${isFragile ? 'text-red-400' : 'text-green-400'}`}>
            {photoOxidized ? 'FAIL' : `${profile.integrityScore}/10`}
          </span>
        </div>
      </div>
      
      <div className="bg-black/40 p-4 rounded border border-white/5">
        <h4 className="font-artisan text-[10px] text-gold uppercase mb-2 tracking-widest font-bold">Reinforcement Recipe (Sec 4.3)</h4>
        <p className="font-artisan text-[11px] leading-relaxed opacity-90">{recipe.recipe}</p>
      </div>
    </div>
  );
};

export default SafetyScan;
