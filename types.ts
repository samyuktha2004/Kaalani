
export enum WeaveType {
  Banarasi = 'Banarasi Silk',
  Kanchipuram = 'Kanchipuram Silk',
  Ikat = 'Ikat (Pochampally)',
  Jamdani = 'Jamdani',
  Paithani = 'Paithani Silk'
}

export interface EngineeringProfile {
  gsmRange: string;
  threadCountRange: string;
  integrityScore: number;
  motifs: { name: string; meaning: string }[];
}

export interface TextileAssessment {
  id: string;
  weave: WeaveType | null;
  photoOxidized: boolean;
  notes: string;
}

export interface ZoneMap {
  vamp: string;
  heelCounter: string;
  eyestays: string;
  sidePanels: string;
}

export interface PatternCoordinates {
  id: string;
  points: [number, number][];
  label: string;
  priority: 'High' | 'Medium' | 'Low';
}
