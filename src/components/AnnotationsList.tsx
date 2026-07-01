import { useState } from 'react';
import { Annotation } from '../types';
import { MapPin, Plus, Trash2, Crosshair, HelpCircle } from 'lucide-react';
import * as THREE from 'three';

interface AnnotationsListProps {
  annotations: Annotation[];
  selectedAnnotation: Annotation | null;
  onSelectAnnotation: (annotation: Annotation | null) => void;
  onAddAnnotation: (annotation: Omit<Annotation, 'id'>) => void;
  onDeleteAnnotation: (id: string) => void;
  pendingClickPoint: THREE.Vector3 | null;
  pendingMeshName: string | null;
  onClearPendingPoint: () => void;
}

export default function AnnotationsList({
  annotations,
  selectedAnnotation,
  onSelectAnnotation,
  onAddAnnotation,
  onDeleteAnnotation,
  pendingClickPoint,
  pendingMeshName,
  onClearPendingPoint
}: AnnotationsListProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pendingClickPoint) return;

    if (!title.trim()) {
      setValidationError('Title is required');
      return;
    }

    onAddAnnotation({
      position: [pendingClickPoint.x, pendingClickPoint.y, pendingClickPoint.z],
      title: title.trim(),
      description: description.trim()
    });

    // Reset form
    setTitle('');
    setDescription('');
    setValidationError(null);
    onClearPendingPoint();
  };

  return (
    <div className="bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-5 flex flex-col gap-4 shadow-xl shrink-0">
      <div className="flex items-center justify-between pb-3 border-b border-white/10">
        <h3 className="text-sm font-bold text-white font-sans tracking-wide flex items-center gap-2">
          <MapPin className="w-4 h-4 text-indigo-400" />
          <span>3D SPACE ANNOTATIONS</span>
        </h3>
        <span className="text-[10px] font-mono font-bold text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 rounded-md">
          {annotations.length} TOTAL
        </span>
      </div>

      {/* Dynamic Creation Form (triggers when user clicks on a mesh) */}
      {pendingClickPoint ? (
        <form onSubmit={handleSubmit} className="bg-black/30 p-4 border border-indigo-500/30 rounded-xl flex flex-col gap-3 animate-fadeIn">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono text-indigo-400 font-bold flex items-center gap-1">
              <Crosshair className="w-3.5 h-3.5 animate-spin-slow" />
              <span>NEW ANNOTATION COORD</span>
            </span>
            <button
              type="button"
              onClick={onClearPendingPoint}
              className="text-[9px] text-slate-400 hover:text-white font-sans cursor-pointer uppercase font-semibold transition-colors"
            >
              Cancel
            </button>
          </div>

          <div className="bg-black/20 p-2 rounded border border-white/10 text-[9px] font-mono text-slate-300 flex flex-col gap-0.5">
            <div className="truncate text-slate-200">
              <strong className="text-slate-500 font-semibold font-sans">Target Mesh:</strong> {pendingMeshName || 'Generic Mesh'}
            </div>
            <div>
              <strong className="text-slate-500 font-semibold font-sans">Position:</strong> X:{pendingClickPoint.x.toFixed(2)}, Y:{pendingClickPoint.y.toFixed(2)}, Z:{pendingClickPoint.z.toFixed(2)}
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="E.g., Titanium Vent Cover"
              className="w-full bg-black/20 border border-white/10 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-indigo-500/50"
            />
          </div>

          <div className="flex flex-col gap-1">
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe what this model details features..."
              rows={2}
              className="w-full bg-black/20 border border-white/10 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 resize-none"
            />
          </div>

          {validationError && (
            <p className="text-[10px] text-indigo-400 font-mono">{validationError}</p>
          )}

          <button
            type="submit"
            className="w-full bg-gradient-to-tr from-indigo-500 to-purple-500 hover:opacity-90 text-white font-mono font-bold text-xs py-2 rounded-lg cursor-pointer transition-colors flex items-center justify-center gap-1 shadow-md"
          >
            <Plus className="w-3.5 h-3.5 stroke-[3]" />
            <span>PLACE PIN IN 3D SPACE</span>
          </button>
        </form>
      ) : (
        /* Prompt instruction to add hotspot */
        <div className="p-3 bg-[#05060a]/40 border border-white/10 rounded-xl flex gap-2 items-start text-slate-500">
          <HelpCircle className="w-4.5 h-4.5 text-indigo-400/75 shrink-0 mt-0.5" />
          <div className="flex flex-col gap-0.5">
            <p className="text-[10px] leading-relaxed font-bold text-slate-300">Place custom annotations!</p>
            <p className="text-[9px] leading-relaxed font-sans text-slate-400">
              Click anywhere on the 3D model surface. A coordinate locator will unlock this panel, allowing you to mount your custom annotation pins directly on the model.
            </p>
          </div>
        </div>
      )}

      {/* Annotations List */}
      <div className="flex flex-col gap-2 max-h-[220px] overflow-y-auto pr-1 custom-scrollbar">
        {annotations.length === 0 ? (
          <div className="bg-black/30 p-6 border border-white/10 rounded-xl text-center text-slate-500 text-[10px] font-mono">
            No active 3D pins placed.
          </div>
        ) : (
          annotations.map((anno) => {
            const isSelected = selectedAnnotation?.id === anno.id;
            return (
              <div
                key={anno.id}
                onClick={() => onSelectAnnotation(isSelected ? null : anno)}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex justify-between items-start group/item ${
                  isSelected
                    ? 'bg-indigo-500/15 border-indigo-500/50 shadow-md shadow-indigo-500/5'
                    : 'bg-black/20 border-white/5 hover:bg-white/5 hover:border-white/15'
                }`}
              >
                <div className="flex flex-col gap-0.5 max-w-[80%]">
                  <span className={`text-xs font-bold transition-colors ${
                    isSelected ? 'text-indigo-400' : 'text-slate-200 group-hover/item:text-white'
                  }`}>
                    {anno.title}
                  </span>
                  <p className="text-[10px] text-slate-400 line-clamp-2 leading-normal">
                    {anno.description}
                  </p>
                  <span className="text-[8px] font-mono text-slate-500 mt-1 uppercase tracking-wide">
                    Pos: [{anno.position[0].toFixed(1)}, {anno.position[1].toFixed(1)}, {anno.position[2].toFixed(1)}]
                  </span>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteAnnotation(anno.id);
                  }}
                  className="text-slate-500 hover:text-red-400 p-1 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
                  title="Remove hotspot"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
