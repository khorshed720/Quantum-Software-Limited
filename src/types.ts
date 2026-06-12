export interface ScratchNote {
  id: string;
  content: string;
  color: string;
  updatedAt: string;
}

export type UtilityTab = 'pdf' | 'keyforge' | 'optimizer' | 'companions';

export type CompanionSubTab = 'unit' | 'bmi' | 'age' | 'tip' | 'notes';
