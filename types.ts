export enum FireworkId {
  HEART = 'heart',
  STAR = 'star',
  RING = 'ring',
  CLASSIC = 'classic',
  METEOR = 'meteor',
  FLOWER = 'flower'
}

export interface FireworkOption {
  id: FireworkId;
  name: string;
  description: string;
  color: string;
  iconName: string; // Used to map to Lucide icons
}

export interface IgnitionResult {
  success: boolean;
  message: string;
  remainingCount?: number;
  nextAllowedTime?: number;
}

export type ViewState = 'HOME' | 'SELECT' | 'SUCCESS';
