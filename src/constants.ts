import { ModelPreset, ViewerSettings } from './types';

export const PRESET_MODELS: ModelPreset[] = [
  {
    id: 'helmet',
    name: 'Damaged Sci-Fi Helmet',
    url: 'https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/DamagedHelmet/glTF-Binary/DamagedHelmet.glb',
    description: 'A highly detailed sci-fi helmet featuring rich PBR textures, glowing emissive maps, and metallic surfaces. Perfect for examining reflections and dynamic environments.',
    scale: 1.6,
    position: [0, 0, 0],
    rotation: [0, 0, 0],
    creator: 'Khronos Group',
    sourceUrl: 'https://github.com/KhronosGroup/glTF-Sample-Models'
  },
  {
    id: 'boombox',
    name: 'Retro Boombox',
    url: 'https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/BoomBox/glTF-Binary/BoomBox.glb',
    description: 'A detailed retro electronic stereo system with knobs, antenna, and speaker meshes. Great for zooming in on high-resolution normal maps and micro-details.',
    scale: 65,
    position: [0, 0, 0],
    rotation: [0, Math.PI, 0],
    creator: 'Khronos Group',
    sourceUrl: 'https://github.com/KhronosGroup/glTF-Sample-Models'
  },
  {
    id: 'duck',
    name: 'Classic Rubber Duck',
    url: 'https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/Duck/glTF-Binary/Duck.glb',
    description: 'The legendary yellow rubber toy duck. A standard test model for 3D renderers, displaying clean diffuse lighting, smooth curves, and simple playful geometry.',
    scale: 1.5,
    position: [0, -0.4, 0],
    rotation: [0, 0, 0],
    creator: 'Sony Pictures Imageworks',
    sourceUrl: 'https://github.com/KhronosGroup/glTF-Sample-Models'
  },
  {
    id: 'avocado',
    name: 'Organic Avocado',
    url: 'https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/Avocado/glTF-Binary/Avocado.glb',
    description: 'An organic culinary model of a sliced avocado, showing detailed leather-like skin, soft internal pulp, and a woody seed texture.',
    scale: 16,
    position: [0, 0, 0],
    rotation: [0, 0, 0],
    creator: 'Microsoft / Khronos',
    sourceUrl: 'https://github.com/KhronosGroup/glTF-Sample-Models'
  },
  {
    id: 'lantern',
    name: 'Medieval Lantern',
    url: 'https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/Lantern/glTF-Binary/Lantern.glb',
    description: 'A vintage metal lantern frame with delicate support chains. Shows fine reflections on the iron frame and offers beautiful shadow mapping opportunities.',
    scale: 0.08,
    position: [0, -1.2, 0],
    rotation: [0, 0, 0],
    creator: 'Khronos Group',
    sourceUrl: 'https://github.com/KhronosGroup/glTF-Sample-Models'
  }
];

export const DEFAULT_SETTINGS: ViewerSettings = {
  ambientIntensity: 0.7,
  directionalIntensity: 1.2,
  pointIntensity: 0.5,
  lightColor: '#ffffff',
  autoRotate: false,
  rotationSpeed: 0.8,
  scaleMultiplier: 1.0,
  environmentPreset: 'studio',
  showGrid: true,
  showAxes: true,
  shadows: true,
  wireframe: false,
  materialColorOverride: null
};

export const INITIAL_ANNOTATIONS: { [modelId: string]: import('./types').Annotation[] } = {
  helmet: [
    {
      id: 'h1',
      position: [0, 0.4, 0.8],
      title: 'Visor Shield',
      description: 'Reflective gold visor material with complex environmental roughness settings.'
    },
    {
      id: 'h2',
      position: [0.6, -0.2, 0.5],
      title: 'Ventilation Port',
      description: 'Intake and exhaust cooling grill showing intricate normal map texturing.'
    }
  ],
  boombox: [
    {
      id: 'b1',
      position: [0, 0.3, 0.4],
      title: 'Tape Deck Window',
      description: 'Clear plastic visual cover displaying cassette spindles.'
    },
    {
      id: 'b2',
      position: [0.6, 0.4, 0.2],
      title: 'Volume Dial',
      description: 'Knurled aluminum control knob with metallic anisotropic reflections.'
    }
  ],
  duck: [
    {
      id: 'd1',
      position: [0, 0.4, 0.5],
      title: 'Beak',
      description: 'Glossy orange surface showing contrasting specular highlights compared to the body.'
    }
  ]
};
