export interface ModelPreset {
  id: string;
  name: string;
  url: string;
  description: string;
  scale: number;
  position: [number, number, number];
  rotation: [number, number, number];
  creator?: string;
  sourceUrl?: string;
}

export type EnvironmentPresetName =
  | 'sunset'
  | 'dawn'
  | 'night'
  | 'warehouse'
  | 'forest'
  | 'apartment'
  | 'studio'
  | 'city'
  | 'park'
  | 'lobby';

export interface ViewerSettings {
  ambientIntensity: number;
  directionalIntensity: number;
  pointIntensity: number;
  lightColor: string;
  autoRotate: boolean;
  rotationSpeed: number;
  scaleMultiplier: number;
  environmentPreset: EnvironmentPresetName | 'none';
  showGrid: boolean;
  showAxes: boolean;
  shadows: boolean;
  wireframe: boolean;
  materialColorOverride: string | null;
}

export interface Annotation {
  id: string;
  position: [number, number, number];
  title: string;
  description: string;
}

export interface ModelMaterial {
  name: string;
  color: string;
  originalColor: string;
  roughness: number;
  metalness: number;
  opacity: number;
  wireframe: boolean;
}
