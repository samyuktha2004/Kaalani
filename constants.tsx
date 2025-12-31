
import { WeaveType, EngineeringProfile } from './types';

export const COLORS = {
  charcoal: '#1A1A1A',
  ivory: '#F9F8F1',
  gold: '#C5A059',
  goldMuted: '#8E7341'
};

export const WEAVE_MATRIX: Record<WeaveType, EngineeringProfile> = {
  [WeaveType.Banarasi]: {
    gsmRange: '70 – 130 (Body); Brocade: 200 - 350',
    threadCountRange: '180 - 250',
    integrityScore: 7,
    motifs: [
      { name: 'Bel Vine', meaning: 'Grace, growth, and continuity.' },
      { name: 'Paisley/Mango', meaning: 'Fertility and abundance.' },
      { name: 'Peacock', meaning: 'Beauty, royalty, and grace.' }
    ]
  },
  [WeaveType.Kanchipuram]: {
    gsmRange: '400 - 800',
    threadCountRange: '250 - 400',
    integrityScore: 9,
    motifs: [
      { name: 'Temple Border', meaning: 'Structural joining of faith and fabric.' },
      { name: 'Peacock (Mayil)', meaning: 'Celebratory elegance.' },
      { name: 'Lotus', meaning: 'Purity, divinity, and new beginnings.' }
    ]
  },
  [WeaveType.Ikat]: {
    gsmRange: '150 - 250',
    threadCountRange: '100 - 180',
    integrityScore: 6,
    motifs: [
      { name: 'Geometric Patterns', meaning: 'Harmony, precision, and mastery.' },
      { name: 'Fused Traditions', meaning: 'Beauty found in transition.' }
    ]
  },
  [WeaveType.Jamdani]: {
    gsmRange: '50 - 120',
    threadCountRange: '80 - 150',
    integrityScore: 3,
    motifs: [
      { name: 'Geometric Motifs', meaning: 'Pixelated blend of artistic traditions.' },
      { name: 'Kalka/Paisley', meaning: 'Fertility and growth.' },
      { name: 'Floral Vines', meaning: 'Nature, life, and interconnectedness.' }
    ]
  },
  [WeaveType.Paithani]: {
    gsmRange: '350 - 600',
    threadCountRange: '200 - 350',
    integrityScore: 8,
    motifs: [
      { name: 'Peacock (Mayil)', meaning: 'Royalty and elaborate plumage.' },
      { name: 'Kalash', meaning: 'Vessel containing centuries of auspicious intent.' },
      { name: 'Lotus', meaning: 'Spiritually significant and pure.' }
    ]
  }
};
