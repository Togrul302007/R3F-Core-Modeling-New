import { useState, useRef, DragEvent, ChangeEvent } from 'react';
import { ModelPreset } from '../types';
import { PRESET_MODELS } from '../constants';
import { Upload, Link2, Box, HelpCircle } from 'lucide-react';

interface ModelSelectorProps {
  selectedPreset: ModelPreset;
  customUrl: string | null;
  onSelectPreset: (preset: ModelPreset) => void;
  onSetCustomUrl: (url: string | null) => void;
}

export default function ModelSelector({
  selectedPreset,
  customUrl,
  onSelectPreset,
  onSetCustomUrl
}: ModelSelectorProps) {
  const [activeTab, setActiveTab] = useState<'presets' | 'url' | 'upload'>('presets');
  const [urlInput, setUrlInput] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [urlError, setUrlError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Switch to Preset model
  const handlePresetSelect = (preset: ModelPreset) => {
    onSetCustomUrl(null);
    onSelectPreset(preset);
  };

  // Submit custom URL
  const handleUrlSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!urlInput.trim()) return;
    
    // Simple verification
    if (!urlInput.startsWith('http://') && !urlInput.startsWith('https://')) {
      setUrlError('URL must start with http:// or https://');
      return;
    }
    
    if (!urlInput.endsWith('.glb') && !urlInput.endsWith('.gltf')) {
      setUrlError('Warning: URL does not end with .glb or .gltf, but loading will still be attempted.');
    } else {
      setUrlError(null);
    }

    onSetCustomUrl(urlInput.trim());
  };

  // Drag & drop file actions
  const handleDrag = (e: DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const processFile = (file: File) => {
    if (!file.name.endsWith('.glb') && !file.name.endsWith('.gltf')) {
      setUploadError('Only self-contained .glb or .gltf files are supported.');
      return;
    }
    setUploadError(null);
    const objectUrl = URL.createObjectURL(file);
    onSetCustomUrl(objectUrl);
  };

  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  const clearCustom = () => {
    onSetCustomUrl(null);
    setUrlInput('');
    setUploadError(null);
    setUrlError(null);
  };

  return (
    <div className="bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-5 flex flex-col gap-4 shadow-xl">
      <div className="flex items-center justify-between pb-3 border-b border-white/10">
        <h3 className="text-sm font-bold text-white font-sans tracking-wide flex items-center gap-2">
          <Box className="w-4 h-4 text-indigo-400" />
          <span>3D ASSET SOURCE</span>
        </h3>
        {(customUrl) && (
          <button
            onClick={clearCustom}
            className="text-[10px] text-indigo-400 hover:text-indigo-300 font-mono font-bold border border-indigo-500/20 px-2 py-0.5 rounded hover:bg-indigo-500/10 cursor-pointer transition-colors backdrop-blur-sm"
          >
            RESET TO PRESETS
          </button>
        )}
      </div>

      {/* Source Tab Header */}
      <div className="grid grid-cols-3 bg-black/30 p-1 rounded-xl border border-white/10">
        <button
          onClick={() => setActiveTab('presets')}
          className={`py-2 text-[11px] font-mono font-semibold rounded-lg cursor-pointer transition-all ${
            activeTab === 'presets' && !customUrl
              ? 'bg-white/10 text-indigo-400 shadow'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          PRESETS
        </button>
        <button
          onClick={() => setActiveTab('url')}
          className={`py-2 text-[11px] font-mono font-semibold rounded-lg cursor-pointer transition-all ${
            activeTab === 'url' || (customUrl && !customUrl.startsWith('blob:'))
              ? 'bg-white/10 text-indigo-400 shadow'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          REMOTE URL
        </button>
        <button
          onClick={() => setActiveTab('upload')}
          className={`py-2 text-[11px] font-mono font-semibold rounded-lg cursor-pointer transition-all ${
            activeTab === 'upload' || (customUrl && customUrl.startsWith('blob:'))
              ? 'bg-white/10 text-indigo-400 shadow'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          UPLOAD FILE
        </button>
      </div>

      {/* Presets Panel */}
      {activeTab === 'presets' && (
        <div className="flex flex-col gap-2.5">
          <div className="grid grid-cols-1 gap-2 max-h-[220px] overflow-y-auto pr-1 custom-scrollbar">
            {PRESET_MODELS.map((preset) => {
              const isSelected = selectedPreset.id === preset.id && !customUrl;
              return (
                <button
                  key={preset.id}
                  onClick={() => handlePresetSelect(preset)}
                  className={`text-left p-3 rounded-xl border transition-all flex flex-col gap-1 cursor-pointer group ${
                    isSelected
                      ? 'bg-indigo-500/15 border-indigo-500 shadow-md shadow-indigo-500/10'
                      : 'bg-black/20 border-white/5 hover:bg-white/5 hover:border-white/15'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`text-xs font-bold font-sans transition-colors ${
                      isSelected ? 'text-indigo-400' : 'text-slate-200 group-hover:text-white'
                    }`}>
                      {preset.name}
                    </span>
                    <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wider bg-white/5 px-1.5 py-0.5 rounded border border-white/5">
                      {preset.creator || 'Asset'}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-400 font-sans leading-relaxed line-clamp-2">
                    {preset.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* URL Import Panel */}
      {activeTab === 'url' && (
        <form onSubmit={handleUrlSubmit} className="flex flex-col gap-3">
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">
              Enter Public GLB / GLTF Link
            </label>
            <div className="relative">
              <input
                type="text"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                placeholder="https://example.com/model.glb"
                className="w-full bg-black/30 border border-white/10 rounded-xl px-3 py-2.5 text-xs text-slate-200 font-mono placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 transition-colors pr-8"
              />
              <Link2 className="absolute right-3 top-3 w-4 h-4 text-slate-600" />
            </div>
            {urlError && <p className="text-[10px] text-indigo-400 font-mono mt-1">{urlError}</p>}
          </div>

          <button
            type="submit"
            disabled={!urlInput.trim()}
            className="w-full bg-gradient-to-tr from-indigo-500 to-purple-500 hover:opacity-90 disabled:from-white/5 disabled:to-white/5 disabled:text-slate-600 text-white text-xs font-mono font-bold py-2.5 rounded-xl cursor-pointer transition-all shadow-[0_0_20px_rgba(99,102,241,0.2)]"
          >
            LOAD REMOTE MODEL
          </button>

          {customUrl && !customUrl.startsWith('blob:') && (
            <div className="p-3 bg-black/25 border border-white/10 rounded-xl flex flex-col gap-1">
              <span className="text-[10px] text-emerald-400 font-mono font-bold uppercase tracking-wider">Active Custom URL:</span>
              <span className="text-[10px] text-slate-400 font-mono truncate">{customUrl}</span>
            </div>
          )}
        </form>
      )}

      {/* File Upload Panel */}
      {activeTab === 'upload' && (
        <div className="flex flex-col gap-3">
          <div
            onDragEnter={handleDrag}
            onDragOver={handleDrag}
            onDragLeave={handleDrag}
            onDrop={handleDrop}
            onClick={triggerFileSelect}
            className={`border-2 border-dashed rounded-xl p-5 flex flex-col items-center justify-center gap-2 cursor-pointer transition-all ${
              dragActive
                ? 'bg-indigo-500/10 border-indigo-500'
                : 'bg-black/20 border-white/10 hover:bg-white/5 hover:border-white/20'
            }`}
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept=".glb,.gltf"
              className="hidden"
            />
            <div className="p-2.5 bg-white/5 rounded-full border border-white/10 text-indigo-400">
              <Upload className="w-5 h-5 text-indigo-400" />
            </div>
            <div className="text-center">
              <p className="text-xs font-bold text-slate-200">Drag & drop your 3D model here</p>
              <p className="text-[10px] text-slate-500 font-sans mt-0.5">Or click to browse your computer</p>
            </div>
            <span className="text-[9px] font-mono text-indigo-400/80 bg-indigo-500/5 px-2 py-0.5 rounded border border-indigo-500/10 uppercase tracking-widest mt-1">
              Supports .GLB & .GLTF
            </span>
          </div>

          {uploadError && (
            <p className="text-[10px] text-red-400 font-mono text-center">{uploadError}</p>
          )}

          {customUrl && customUrl.startsWith('blob:') && (
            <div className="p-3 bg-black/25 border border-white/10 rounded-xl flex flex-col gap-1">
              <span className="text-[10px] text-emerald-400 font-mono font-bold uppercase tracking-wider">Active Uploaded File:</span>
              <span className="text-[10px] text-slate-400 font-mono truncate">Local File loaded in browser memory</span>
            </div>
          )}

          <div className="p-3 bg-black/25 border border-white/10 rounded-xl flex gap-2 items-start text-slate-500">
            <HelpCircle className="w-4 h-4 text-slate-600 shrink-0 mt-0.5" />
            <p className="text-[9px] leading-relaxed font-sans">
              Since 3D scenes require textures and buffers, uploading fully-embedded, self-contained <strong className="text-slate-400">.glb</strong> files yields the best performance and perfect material visuals.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
