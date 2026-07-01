import { Suspense, Component, ReactNode } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Html, useProgress, Environment } from '@react-three/drei';
import * as THREE from 'three';
import { ViewerSettings, Annotation, ModelMaterial, ModelPreset } from '../types';
import Model from './Model';

// Custom loading screen for Suspense
function CanvasLoader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div className="flex flex-col items-center justify-center bg-[#05060a]/90 border border-white/10 p-6 rounded-2xl shadow-2xl backdrop-blur-lg min-w-[240px] text-center">
        <div className="relative w-16 h-16 flex items-center justify-center mb-4">
          <div className="absolute inset-0 border-4 border-indigo-500/20 rounded-full" />
          <div className="absolute inset-0 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
          <span className="text-indigo-400 font-mono text-xs font-bold">{progress.toFixed(0)}%</span>
        </div>
        <div className="text-indigo-400 font-mono font-semibold tracking-wider text-sm uppercase">Loading Assets</div>
        <div className="text-slate-400 font-mono text-[10px] mt-1">Parsing 3D Geometry & Textures</div>
        <div className="w-full bg-black/40 h-1.5 rounded-full mt-4 overflow-hidden border border-white/5">
          <div 
            className="bg-indigo-500 h-full rounded-full transition-all duration-300 ease-out" 
            style={{ width: `${progress}%` }} 
          />
        </div>
      </div>
    </Html>
  );
}

// Error Boundary for WebGL/Canvas crashes
class CanvasErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean; error: Error | null }> {
  state = { hasError: false, error: null };

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: any) {
    console.error("Canvas error caught:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center h-full w-full bg-[#05060a]/80 border border-red-500/20 rounded-2xl p-8 text-center backdrop-blur-md">
          <div className="bg-red-500/10 p-4 rounded-full text-red-500 mb-4 border border-red-500/20 animate-pulse">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h3 className="text-lg font-bold text-white font-sans">WebGL Rendering Error</h3>
          <p className="text-slate-400 text-sm max-w-md mt-2 font-mono text-[11px]">
            {this.state.error?.message || 'Failed to initialize the 3D Canvas context. Please ensure hardware acceleration is enabled in your browser.'}
          </p>
          <button
            onClick={() => window.location.reload()}
            className="mt-6 px-4 py-2 bg-gradient-to-tr from-indigo-500 to-purple-500 hover:opacity-90 text-white font-mono font-bold text-xs rounded-lg transition-all cursor-pointer shadow-[0_0_15px_rgba(99,102,241,0.2)]"
          >
            RELOAD VIEWER
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

interface ModelCanvasProps {
  preset: ModelPreset;
  customUrl: string | null;
  settings: ViewerSettings;
  annotations: Annotation[];
  materialColors: { [materialName: string]: string };
  selectedAnnotation: Annotation | null;
  onMeshClick: (meshName: string, materialName: string, point: THREE.Vector3) => void;
  onAnnotationClick: (annotation: Annotation) => void;
  onMaterialsLoaded: (materials: ModelMaterial[]) => void;
}

export default function ModelCanvas({
  preset,
  customUrl,
  settings,
  annotations,
  materialColors,
  selectedAnnotation,
  onMeshClick,
  onAnnotationClick,
  onMaterialsLoaded
}: ModelCanvasProps) {
  const activeUrl = customUrl || preset.url;

  return (
    <div id="3d-canvas-container" className="relative w-full h-full bg-[#05060a]/30 rounded-2xl border border-white/10 overflow-hidden shadow-2xl group/canvas backdrop-blur-sm">
      {/* Visual background accents */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.08)_0%,rgba(5,6,10,0.85)_100%)] pointer-events-none" />

      {/* Orbit Indicator Overlay */}
      <div className="absolute top-4 left-4 z-10 flex items-center gap-2 bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 text-[10px] text-slate-400 font-mono tracking-wide pointer-events-none transition-opacity group-hover/canvas:opacity-100 opacity-60">
        <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
        <span>Drag to rotate • Scroll to zoom • Right-click to pan</span>
      </div>

      <CanvasErrorBoundary>
        <Canvas
          shadows={settings.shadows}
          camera={{ position: [3, 2, 4], fov: 45 }}
          className="w-full h-full cursor-grab active:cursor-grabbing"
          gl={{ antialias: true, preserveDrawingBuffer: true }}
        >
          {/* Light setup */}
          <ambientLight intensity={settings.ambientIntensity} color={settings.lightColor} />
          
          <directionalLight
            intensity={settings.directionalIntensity}
            color={settings.lightColor}
            position={[5, 8, 5]}
            castShadow={settings.shadows}
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
            shadow-bias={-0.0001}
          />
          
          <pointLight
            intensity={settings.pointIntensity}
            color={settings.lightColor}
            position={[-5, 5, -5]}
          />

          <spotLight
            intensity={0.4}
            position={[0, 10, 0]}
            angle={0.4}
            penumbra={1}
            castShadow={settings.shadows}
          />

          {/* Model with Suspense */}
          <Suspense fallback={<CanvasLoader />}>
            <Model
              url={activeUrl}
              settings={settings}
              presetScale={preset.scale}
              presetPosition={preset.position}
              presetRotation={preset.rotation}
              materialColors={materialColors}
              onMeshClick={onMeshClick}
              onMaterialsLoaded={onMaterialsLoaded}
            />

            {/* Environmental reflection map */}
            {settings.environmentPreset !== 'none' && (
              <Environment preset={settings.environmentPreset} />
            )}
          </Suspense>

          {/* Interactive Helpers */}
          {settings.showGrid && (
            <gridHelper
              args={[12, 12, '#6366f1', '#334155']}
              position={[0, -1.2, 0]}
            />
          )}

          {settings.showAxes && (
            <axesHelper args={[2]} />
          )}

          {/* 3D Space Annotations */}
          {annotations.map((anno) => {
            const isSelected = selectedAnnotation?.id === anno.id;
            return (
              <Html
                key={anno.id}
                position={anno.position}
                distanceFactor={5}
                center
              >
                <div className="relative group/anno select-none">
                  {/* Glowing core dot */}
                  <button
                    onClick={() => onAnnotationClick(anno)}
                    className={`w-6 h-6 flex items-center justify-center rounded-full border cursor-pointer shadow-lg transition-all duration-300 ${
                      isSelected
                        ? 'bg-indigo-500 border-white text-slate-950 scale-125 ring-4 ring-indigo-500/30'
                        : 'bg-[#05060a]/90 hover:bg-indigo-500 border-indigo-500/80 text-indigo-400 hover:text-white hover:scale-110'
                    }`}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                    </svg>
                  </button>

                  {/* Tooltip dialog */}
                  <div className={`absolute top-8 left-1/2 -translate-x-1/2 bg-[#05060a]/90 border text-slate-200 p-3 rounded-xl shadow-2xl w-48 backdrop-blur-md pointer-events-auto transition-all duration-300 origin-bottom ${
                    isSelected 
                      ? 'scale-100 opacity-100 translate-y-0 border-indigo-500/50 z-50' 
                      : 'scale-75 opacity-0 pointer-events-none translate-y-2 border-white/5'
                  }`}>
                    {/* Tiny arrow pointing to the button */}
                    <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-[#05060a] rotate-45 border-t border-l border-inherit" />
                    
                    <div className="relative z-10">
                      <div className="font-sans font-bold text-xs text-indigo-400 tracking-wide truncate mb-1">{anno.title}</div>
                      <div className="font-sans text-[10px] text-slate-400 leading-normal line-clamp-3">{anno.description}</div>
                    </div>
                  </div>
                </div>
              </Html>
            );
          })}

          <OrbitControls 
            enableDamping 
            dampingFactor={0.05}
            maxPolarAngle={Math.PI / 1.8} // Limit camera from going underneath the grid excessively
            minDistance={1.2}
            maxDistance={12}
          />
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
}
