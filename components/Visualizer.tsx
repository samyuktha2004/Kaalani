
import React from 'react';
import { PatternCoordinates } from '../types';
import { COLORS } from '../constants';

interface VisualizerProps {
  coordinates: PatternCoordinates[];
  loading: boolean;
}

const Visualizer: React.FC<VisualizerProps> = ({ coordinates, loading }) => {
  if (loading) {
    return (
      <div className="w-full aspect-video flex items-center justify-center bg-[#222] border border-dashed border-[#C5A059] rounded-lg">
        <p className="font-artisan animate-pulse text-[#C5A059]">CALCULATING ZERO-WASTE OPTIMIZATION...</p>
      </div>
    );
  }

  return (
    <div className="relative w-full aspect-video bg-[#222] border border-[#C5A059] rounded-lg overflow-hidden group">
      <div className="absolute inset-0 opacity-10 pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#C5A059 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
      
      <svg viewBox="0 0 100 60" className="w-full h-full drop-shadow-2xl">
        {coordinates.map((coord, idx) => (
          <g key={coord.id || idx} className="hover:opacity-80 transition-opacity cursor-crosshair">
            <polygon
              points={coord.points.map(p => p.join(',')).join(' ')}
              fill={coord.label === 'Vamp' ? '#C5A05944' : '#C5A05922'}
              stroke={COLORS.gold}
              strokeWidth="0.5"
            />
            <text
              x={coord.points[0][0]}
              y={coord.points[0][1] - 1}
              fill={COLORS.gold}
              fontSize="2"
              className="font-artisan font-bold uppercase"
            >
              {coord.label}
            </text>
          </g>
        ))}
      </svg>
      
      <div className="absolute bottom-4 right-4 text-[10px] font-artisan text-[#C5A059]/60">
        KAALANI_ZERO_WASTE_V1.0
      </div>
    </div>
  );
};

export default Visualizer;
