import { useState } from 'react';
import { ViewerSettings, EnvironmentPresetName, ModelMaterial } from '../types';
import { Sliders, Sun, RotateCw, Layers, Grid, Palette, RefreshCw } from 'lucide-react';

interface SidebarControlsProps {
  settings: ViewerSettings;
  onChangeSettings: (settings: Partial<ViewerSettings>) => void;
  onResetScene: () => void;
  loadedMaterials: ModelMaterial[];
  materialColors: { [materialName: string]: string };
  onChangeMaterialColor: (materialName: string, color: string) => void;
  onResetMaterials: () => void;
}

export default function SidebarControls({
  settings,
  onChangeSettings,
  onResetScene,
  loadedMaterials,
  materialColors,
  onChangeMaterialColor,
  onResetMaterials
}: SidebarControlsProps) {
  const [activeTab, setActiveTab] = useState<'lighting' | 'model' | 'materials'>('lighting');

  const envPresets: { value: EnvironmentPresetName | 'none'; label: string }[] = [
    { value: 'none', label: 'Flat Color (None)' },
    { value: 'studio', label: 'Studio Neutral' },
    { value: 'sunset', label: 'Warm Sunset' },
    { value: 'dawn', label: 'Morning Dawn' },
    { value: 'city', label: 'Urban City' },
    { value: 'forest', label: 'Natural Forest' },
    { value: 'warehouse', label: 'Industrial Warehouse' },
    { value: 'lobby', label: 'Luxury Lobby' }
  ];

  return (
    <div className="bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-5 flex flex-col gap-4 shadow-xl shrink-0">
      <div className="flex items-center justify-between pb-3 border-b border-white/10">
        <h3 className="text-sm font-bold text-white font-sans tracking-wide flex items-center gap-2">
          <Sliders className="w-4 h-4 text-indigo-400" />
          <span>VIEWPORT CONTROLS</span>
        </h3>
        <button
          onClick={onResetScene}
          title="Reset lights and toggles to default"
          className="text-slate-400 hover:text-indigo-400 hover:bg-white/5 p-1.5 rounded-lg transition-all cursor-pointer border border-transparent hover:border-white/10"
        >
          <RefreshCw className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Tab controls */}
      <div className="grid grid-cols-3 bg-black/30 p-1 rounded-xl border border-white/10">
        <button
          onClick={() => setActiveTab('lighting')}
          className={`py-2 text-[10px] font-mono font-semibold rounded-lg flex flex-col items-center gap-1 cursor-pointer transition-all ${
            activeTab === 'lighting' ? 'bg-white/10 text-indigo-400 shadow-md border border-white/10' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Sun className="w-3.5 h-3.5" />
          <span>LIGHTING</span>
        </button>
        <button
          onClick={() => setActiveTab('model')}
          className={`py-2 text-[10px] font-mono font-semibold rounded-lg flex flex-col items-center gap-1 cursor-pointer transition-all ${
            activeTab === 'model' ? 'bg-white/10 text-indigo-400 shadow-md border border-white/10' : 'text-slate-400 hover:text-white'
          }`}
        >
          <RotateCw className="w-3.5 h-3.5" />
          <span>MOVEMENT</span>
        </button>
        <button
          onClick={() => setActiveTab('materials')}
          className={`py-2 text-[10px] font-mono font-semibold rounded-lg flex flex-col items-center gap-1 cursor-pointer transition-all ${
            activeTab === 'materials' ? 'bg-white/10 text-indigo-400 shadow-md border border-white/10' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Palette className="w-3.5 h-3.5" />
          <span>MATERIALS</span>
        </button>
      </div>

      {/* Lighting controls tab */}
      {activeTab === 'lighting' && (
        <div className="flex flex-col gap-4">
          {/* Ambient light slider */}
          <div className="flex flex-col gap-1.5">
            <div className="flex justify-between items-center text-[10px] font-mono">
              <span className="text-slate-400">Ambient Light Intensity</span>
              <span className="text-indigo-400 font-bold">{settings.ambientIntensity.toFixed(1)}x</span>
            </div>
            <input
              type="range"
              min="0"
              max="2"
              step="0.1"
              value={settings.ambientIntensity}
              onChange={(e) => onChangeSettings({ ambientIntensity: parseFloat(e.target.value) })}
              className="w-full accent-indigo-500 bg-black/30 h-1.5 rounded-lg appearance-none cursor-pointer border border-white/5"
            />
          </div>

          {/* Directional light slider */}
          <div className="flex flex-col gap-1.5">
            <div className="flex justify-between items-center text-[10px] font-mono">
              <span className="text-slate-400">Directional Light Intensity</span>
              <span className="text-indigo-400 font-bold">{settings.directionalIntensity.toFixed(1)}x</span>
            </div>
            <input
              type="range"
              min="0"
              max="3"
              step="0.1"
              value={settings.directionalIntensity}
              onChange={(e) => onChangeSettings({ directionalIntensity: parseFloat(e.target.value) })}
              className="w-full accent-indigo-500 bg-black/30 h-1.5 rounded-lg appearance-none cursor-pointer border border-white/5"
            />
          </div>

          {/* Point light intensity */}
          <div className="flex flex-col gap-1.5">
            <div className="flex justify-between items-center text-[10px] font-mono">
              <span className="text-slate-400">Point Light Intensity</span>
              <span className="text-indigo-400 font-bold">{settings.pointIntensity.toFixed(1)}x</span>
            </div>
            <input
              type="range"
              min="0"
              max="2"
              step="0.1"
              value={settings.pointIntensity}
              onChange={(e) => onChangeSettings({ pointIntensity: parseFloat(e.target.value) })}
              className="w-full accent-indigo-500 bg-black/30 h-1.5 rounded-lg appearance-none cursor-pointer border border-white/5"
            />
          </div>

          {/* Light Color Selector */}
          <div className="flex justify-between items-center bg-black/20 p-2.5 rounded-xl border border-white/10 shadow-sm">
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-slate-300 font-sans">Main Light Color</span>
              <span className="text-[9px] font-mono text-slate-500 uppercase">{settings.lightColor}</span>
            </div>
            <input
              type="color"
              value={settings.lightColor}
              onChange={(e) => onChangeSettings({ lightColor: e.target.value })}
              className="w-8 h-8 rounded-lg cursor-pointer bg-transparent border-0 outline-none"
            />
          </div>

          {/* Environmental preset selector */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">
              Environmental Preset Map
            </label>
            <select
              value={settings.environmentPreset}
              onChange={(e) => onChangeSettings({ environmentPreset: e.target.value as EnvironmentPresetName | 'none' })}
              className="w-full bg-black/30 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-300 font-mono focus:outline-none focus:border-indigo-500/30 cursor-pointer"
            >
              {envPresets.map((preset) => (
                <option key={preset.value} value={preset.value}>
                  {preset.label}
                </option>
              ))}
            </select>
          </div>

          {/* Shadow toggle */}
          <label className="flex items-center justify-between bg-black/20 p-2.5 rounded-xl border border-white/10 cursor-pointer hover:border-white/20 transition-all">
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-slate-300 font-sans">Realistic Shadows</span>
              <span className="text-[9px] text-slate-500 font-sans">Cast real-time geometric shadows</span>
            </div>
            <input
              type="checkbox"
              checked={settings.shadows}
              onChange={(e) => onChangeSettings({ shadows: e.target.checked })}
              className="sr-only peer"
            />
            <div className="relative w-8 h-4 bg-zinc-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-zinc-400 after:border-zinc-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-indigo-500 peer-checked:after:bg-[#05060a] peer-checked:after:border-indigo-500" />
          </label>
        </div>
      )}

      {/* Model adjustments tab */}
      {activeTab === 'model' && (
        <div className="flex flex-col gap-4">
          {/* Auto rotate toggle */}
          <label className="flex items-center justify-between bg-black/20 p-2.5 rounded-xl border border-white/10 cursor-pointer hover:border-white/20 transition-all">
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-slate-300 font-sans flex items-center gap-1">
                <span>Continuous Spin</span>
              </span>
              <span className="text-[9px] text-slate-500 font-sans">Spin model automatically around the Y-axis</span>
            </div>
            <input
              type="checkbox"
              checked={settings.autoRotate}
              onChange={(e) => onChangeSettings({ autoRotate: e.target.checked })}
              className="sr-only peer"
            />
            <div className="relative w-8 h-4 bg-zinc-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-zinc-400 after:border-zinc-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-indigo-500 peer-checked:after:bg-[#05060a] peer-checked:after:border-indigo-500" />
          </label>

          {/* Spin Speed */}
          {settings.autoRotate && (
            <div className="flex flex-col gap-1.5 animate-fadeIn">
              <div className="flex justify-between items-center text-[10px] font-mono">
                <span className="text-slate-400">Rotation Speed</span>
                <span className="text-indigo-400 font-bold">{settings.rotationSpeed.toFixed(1)} rad/s</span>
              </div>
              <input
                type="range"
                min="0.1"
                max="3"
                step="0.1"
                value={settings.rotationSpeed}
                onChange={(e) => onChangeSettings({ rotationSpeed: parseFloat(e.target.value) })}
                className="w-full accent-indigo-500 bg-black/30 h-1.5 rounded-lg appearance-none cursor-pointer border border-white/5"
              />
            </div>
          )}

          {/* Scale adjustment slider */}
          <div className="flex flex-col gap-1.5">
            <div className="flex justify-between items-center text-[10px] font-mono">
              <span className="text-slate-400">Model Scale Adjustment</span>
              <span className="text-indigo-400 font-bold">{settings.scaleMultiplier.toFixed(2)}x</span>
            </div>
            <input
              type="range"
              min="0.2"
              max="2.5"
              step="0.05"
              value={settings.scaleMultiplier}
              onChange={(e) => onChangeSettings({ scaleMultiplier: parseFloat(e.target.value) })}
              className="w-full accent-indigo-500 bg-black/30 h-1.5 rounded-lg appearance-none cursor-pointer border border-white/5"
            />
          </div>

          {/* Wireframe toggle */}
          <label className="flex items-center justify-between bg-black/20 p-2.5 rounded-xl border border-white/10 cursor-pointer hover:border-white/20 transition-all">
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-slate-300 font-sans flex items-center gap-1">
                <Layers className="w-3 h-3 text-indigo-400" />
                <span>Show Wireframe Mode</span>
              </span>
              <span className="text-[9px] text-slate-500 font-sans">View polygonal triangles and skeleton meshes</span>
            </div>
            <input
              type="checkbox"
              checked={settings.wireframe}
              onChange={(e) => onChangeSettings({ wireframe: e.target.checked })}
              className="sr-only peer"
            />
            <div className="relative w-8 h-4 bg-zinc-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-zinc-400 after:border-zinc-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-indigo-500 peer-checked:after:bg-[#05060a] peer-checked:after:border-indigo-500" />
          </label>

          {/* Grid and Axis toggles */}
          <div className="grid grid-cols-2 gap-2 mt-1">
            <button
              onClick={() => onChangeSettings({ showGrid: !settings.showGrid })}
              className={`flex items-center justify-center gap-1.5 py-2 px-3 border rounded-xl text-[10px] font-mono cursor-pointer transition-all ${
                settings.showGrid
                  ? 'bg-indigo-500/10 border-indigo-500/50 text-indigo-400'
                  : 'bg-black/20 border-white/10 text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Grid className="w-3.5 h-3.5" />
              <span>{settings.showGrid ? 'Hide Grid' : 'Show Grid'}</span>
            </button>
            <button
              onClick={() => onChangeSettings({ showAxes: !settings.showAxes })}
              className={`flex items-center justify-center gap-1.5 py-2 px-3 border rounded-xl text-[10px] font-mono cursor-pointer transition-all ${
                settings.showAxes
                  ? 'bg-indigo-500/10 border-indigo-500/50 text-indigo-400'
                  : 'bg-black/20 border-white/10 text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <RotateCw className="w-3.5 h-3.5" />
              <span>{settings.showAxes ? 'Hide Axes' : 'Show Axes'}</span>
            </button>
          </div>
        </div>
      )}

      {/* Materials customizing explorer */}
      {activeTab === 'materials' && (
        <div className="flex flex-col gap-3">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
              Mesh Material Editor
            </span>
            {Object.keys(materialColors).length > 0 && (
              <button
                onClick={onResetMaterials}
                className="text-[9px] text-indigo-400 hover:text-indigo-300 font-mono font-bold hover:underline cursor-pointer"
              >
                RESET COLORS
              </button>
            )}
          </div>

          <p className="text-[10px] text-slate-500 leading-relaxed font-sans mb-1">
            Below are unique materials loaded from the 3D model meshes. Use the pickers to alter colors instantly in 3D space.
          </p>

          <div className="flex flex-col gap-2 max-h-[220px] overflow-y-auto pr-1 custom-scrollbar">
            {loadedMaterials.length === 0 ? (
              <div className="bg-black/30 p-4 border border-white/10 rounded-xl text-center text-slate-500 text-[10px] font-mono">
                No distinct materials detected. Ensure your GLB has defined materials.
              </div>
            ) : (
              loadedMaterials.map((mat) => {
                const activeColor = materialColors[mat.name] || mat.originalColor;
                return (
                  <div
                    key={mat.name}
                    className="flex items-center justify-between p-2 bg-black/20 border border-white/10 hover:border-white/20 rounded-xl transition-all"
                  >
                    <div className="flex flex-col gap-0.5 truncate max-w-[70%]">
                      <span className="text-[10px] font-bold text-slate-300 font-sans truncate" title={mat.name}>
                        {mat.name}
                      </span>
                      <span className="text-[8px] font-mono text-slate-500 uppercase tracking-wide">
                        {activeColor}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={activeColor}
                        onChange={(e) => onChangeMaterialColor(mat.name, e.target.value)}
                        className="w-7 h-7 rounded-lg cursor-pointer bg-transparent border-0 outline-none"
                      />
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
