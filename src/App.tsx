import { useState, useEffect } from 'react';
import Header from './components/Header';
import ModelSelector from './components/ModelSelector';
import SidebarControls from './components/SidebarControls';
import AnnotationsList from './components/AnnotationsList';
import ModelCanvas from './components/ModelCanvas';
import { ModelPreset, ViewerSettings, Annotation, ModelMaterial } from './types';
import { PRESET_MODELS, DEFAULT_SETTINGS, INITIAL_ANNOTATIONS } from './constants';
import * as THREE from 'three';
import { Sparkles, Info } from 'lucide-react';

export default function App() {
  // Active model states
  const [selectedPreset, setSelectedPreset] = useState<ModelPreset>(PRESET_MODELS[0]);
  const [customUrl, setCustomUrl] = useState<string | null>(null);

  // Settings
  const [settings, setSettings] = useState<ViewerSettings>(DEFAULT_SETTINGS);

  // Loaded material info from Three.js scene
  const [loadedMaterials, setLoadedMaterials] = useState<ModelMaterial[]>([]);
  const [materialColors, setMaterialColors] = useState<{ [materialName: string]: string }>({});

  // Annotations mapped by model source identifier
  const [modelAnnotations, setModelAnnotations] = useState<{ [modelId: string]: Annotation[] }>({
    helmet: INITIAL_ANNOTATIONS.helmet || [],
    boombox: INITIAL_ANNOTATIONS.boombox || [],
    duck: INITIAL_ANNOTATIONS.duck || [],
    avocado: [],
    lantern: []
  });

  const [selectedAnnotation, setSelectedAnnotation] = useState<Annotation | null>(null);

  // Temporary mesh click location states (for adding a new annotation pin)
  const [pendingClickPoint, setPendingClickPoint] = useState<THREE.Vector3 | null>(null);
  const [pendingMeshName, setPendingMeshName] = useState<string | null>(null);

  // Active key identifier for the current model
  const activeModelId = customUrl ? 'custom' : selectedPreset.id;
  const currentAnnotations = modelAnnotations[activeModelId] || [];

  // Clear states when model source shifts
  useEffect(() => {
    setSelectedAnnotation(null);
    setPendingClickPoint(null);
    setPendingMeshName(null);
    setMaterialColors({});
    setLoadedMaterials([]);
  }, [activeModelId]);

  // Handle setting updates
  const handleChangeSettings = (updated: Partial<ViewerSettings>) => {
    setSettings((prev) => ({ ...prev, ...updated }));
  };

  // Reset entire scene configurations
  const handleResetScene = () => {
    setSettings(DEFAULT_SETTINGS);
  };

  // Highlight or select an annotation pin
  const handleSelectAnnotation = (anno: Annotation | null) => {
    setSelectedAnnotation(anno);
  };

  // Create an annotation locally
  const handleAddAnnotation = (anno: Omit<Annotation, 'id'>) => {
    const newId = 'anno-' + Date.now();
    const newAnno: Annotation = {
      id: newId,
      ...anno
    };

    setModelAnnotations((prev) => {
      const currentList = prev[activeModelId] || [];
      return {
        ...prev,
        [activeModelId]: [...currentList, newAnno]
      };
    });

    // Auto-select the newly added pin
    setSelectedAnnotation(newAnno);
  };

  // Delete an annotation
  const handleDeleteAnnotation = (id: string) => {
    setModelAnnotations((prev) => {
      const currentList = prev[activeModelId] || [];
      return {
        ...prev,
        [activeModelId]: currentList.filter((a) => a.id !== id)
      };
    });

    if (selectedAnnotation?.id === id) {
      setSelectedAnnotation(null);
    }
  };

  // Callback when clicking on any mesh of the model
  const handleMeshClick = (meshName: string, materialName: string, point: THREE.Vector3) => {
    setPendingClickPoint(point);
    setPendingMeshName(meshName);
  };

  // Modify individual mesh material color
  const handleChangeMaterialColor = (materialName: string, color: string) => {
    setMaterialColors((prev) => ({
      ...prev,
      [materialName]: color
    }));
  };

  // Reset all modified material colors
  const handleResetMaterials = () => {
    setMaterialColors({});
  };

  return (
    <div className="min-h-screen bg-[#05060a] text-slate-200 flex flex-col font-sans selection:bg-indigo-500/30 selection:text-indigo-200 relative overflow-hidden">
      {/* Visual background atmospheric lights */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-900/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-900/20 blur-[120px] rounded-full pointer-events-none" />

      {/* Main Studio Header */}
      <Header
        modelName={customUrl ? 'Custom User Upload' : selectedPreset.name}
        creator={customUrl ? 'External GLB' : selectedPreset.creator}
        sourceUrl={customUrl ? undefined : selectedPreset.sourceUrl}
      />

      {/* Primary Application Workspace */}
      <main className="flex-1 p-4 md:p-6 flex flex-col lg:flex-row gap-6 max-w-[1700px] w-full mx-auto relative z-10 overflow-hidden">
        
        {/* Left Column: Interactive 3D Viewport */}
        <div className="flex-1 flex flex-col gap-4 min-w-0">
          
          {/* Responsive Canvas Container */}
          <div className="flex-1 min-h-[450px] lg:min-h-[550px] xl:min-h-[620px] relative">
            <ModelCanvas
              preset={selectedPreset}
              customUrl={customUrl}
              settings={settings}
              annotations={currentAnnotations}
              materialColors={materialColors}
              selectedAnnotation={selectedAnnotation}
              onMeshClick={handleMeshClick}
              onAnnotationClick={handleSelectAnnotation}
              onMaterialsLoaded={setLoadedMaterials}
            />
          </div>

          {/* Quick Stats & Highlight Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-white/5 backdrop-blur-md border border-white/10 p-3 rounded-xl flex flex-col gap-0.5 shadow-lg">
              <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wider">Polygons/Materials</span>
              <span className="text-xs font-bold text-white font-mono">
                {loadedMaterials.length > 0 ? `${loadedMaterials.length} Loaded` : 'Scanning...'}
              </span>
            </div>
            <div className="bg-white/5 backdrop-blur-md border border-white/10 p-3 rounded-xl flex flex-col gap-0.5 shadow-lg">
              <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wider">Rendering Shadows</span>
              <span className={`text-xs font-bold font-mono ${settings.shadows ? 'text-indigo-400' : 'text-slate-500'}`}>
                {settings.shadows ? 'ACTIVATED' : 'DEACTIVATED'}
              </span>
            </div>
            <div className="bg-white/5 backdrop-blur-md border border-white/10 p-3 rounded-xl flex flex-col gap-0.5 shadow-lg">
              <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wider">Auto Rotation</span>
              <span className={`text-xs font-bold font-mono ${settings.autoRotate ? 'text-purple-400' : 'text-slate-500'}`}>
                {settings.autoRotate ? `SPINNING (${settings.rotationSpeed}x)` : 'PAUSED'}
              </span>
            </div>
            <div className="bg-white/5 backdrop-blur-md border border-white/10 p-3 rounded-xl flex flex-col gap-0.5 shadow-lg">
              <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wider">Environment HDRI</span>
              <span className="text-xs font-bold text-white font-mono uppercase truncate" title={settings.environmentPreset}>
                {settings.environmentPreset === 'none' ? 'Flat Light' : settings.environmentPreset}
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Sidebar Panels */}
        <div className="w-full lg:w-[400px] xl:w-[420px] flex flex-col gap-5 lg:max-h-[calc(100vh-140px)] overflow-y-auto pr-1 select-none scrollbar-thin">
          
          {/* Asset selectors (Presets, URL, drag/drop) */}
          <ModelSelector
            selectedPreset={selectedPreset}
            customUrl={customUrl}
            onSelectPreset={setSelectedPreset}
            onSetCustomUrl={setCustomUrl}
          />

          {/* Light, Rotation, Environment and Material Editor */}
          <SidebarControls
            settings={settings}
            onChangeSettings={handleChangeSettings}
            onResetScene={handleResetScene}
            loadedMaterials={loadedMaterials}
            materialColors={materialColors}
            onChangeMaterialColor={handleChangeMaterialColor}
            onResetMaterials={handleResetMaterials}
          />

          {/* Interactive Annotation Hotspots Management */}
          <AnnotationsList
            annotations={currentAnnotations}
            selectedAnnotation={selectedAnnotation}
            onSelectAnnotation={handleSelectAnnotation}
            onAddAnnotation={handleAddAnnotation}
            onDeleteAnnotation={handleDeleteAnnotation}
            pendingClickPoint={pendingClickPoint}
            pendingMeshName={pendingMeshName}
            onClearPendingPoint={() => {
              setPendingClickPoint(null);
              setPendingMeshName(null);
            }}
          />

          {/* Educational Objectives Banner */}
          <div className="bg-white/5 backdrop-blur-md border border-white/10 p-4 rounded-2xl flex gap-3 items-start shadow-xl">
            <div className="bg-gradient-to-tr from-indigo-500 to-purple-500 p-2 rounded-xl text-white border border-white/20">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="flex flex-col gap-1">
              <h4 className="text-xs font-bold text-white font-sans flex items-center gap-1">
                <span>Learning Objectives Completed</span>
              </h4>
              <p className="text-[10px] text-slate-400 font-sans leading-relaxed">
                This sandbox demonstrates standard 3D web techniques: declarative scene rendering using <strong className="text-slate-200">@react-three/fiber</strong>, asset loading via <strong className="text-slate-200">useGLTF</strong>, dynamic lighting/shadow maps, world-to-local translation for coordinate annotations, and real-time material mesh traversal.
              </p>
            </div>
          </div>

        </div>
      </main>

      {/* Minimal Footer */}
      <footer className="bg-white/5 backdrop-blur-xl border-t border-white/10 px-6 py-3 flex items-center justify-between text-[9px] font-mono text-slate-400 z-40">
        <div className="flex items-center gap-1.5">
          <Info className="w-3.5 h-3.5 text-zinc-600" />
          <span>Interactive 3D Sandbox • Fully offline-capable local storage simulation</span>
        </div>
        <span>BU proyekti hazirla sonra mənə zip kimi at.</span>
      </footer>
    </div>
  );
}
