import { Box, HelpCircle, Sparkles, Orbit } from 'lucide-react';

interface HeaderProps {
  modelName: string;
  sourceUrl?: string;
  creator?: string;
}

export default function Header({ modelName, sourceUrl, creator }: HeaderProps) {
  return (
    <header className="bg-white/5 backdrop-blur-xl border-b border-white/10 px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 sticky top-0 z-40 shadow-lg">
      <div className="flex items-center gap-3">
        <div className="p-2.5 bg-indigo-500/10 border border-indigo-500/30 rounded-xl text-indigo-400 shadow-lg shadow-indigo-500/5 animate-pulse">
          <Orbit className="w-5 h-5 stroke-[2]" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-sm font-bold text-white font-sans tracking-wider uppercase">3D STUDIO EXPLORER</h1>
            <span className="text-[9px] font-mono font-bold text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 rounded-full flex items-center gap-1 shadow-sm">
              <Sparkles className="w-2.5 h-2.5" />
              <span>THREE.JS v160</span>
            </span>
          </div>
          <p className="text-[10px] text-slate-400 font-sans mt-0.5">
            React Three Fiber & Drei Interactive Model Prototyping Laboratory
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 flex-wrap md:flex-nowrap">
        {/* Active Asset Metadata Banner */}
        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl px-3 py-1.5 flex items-center gap-3 shadow-md">
          <div className="flex flex-col">
            <span className="text-[8px] font-mono text-slate-400 uppercase tracking-widest">Active 3D Asset</span>
            <span className="text-xs font-bold text-white truncate max-w-[150px]" title={modelName}>
              {modelName}
            </span>
          </div>
          {creator && (
            <div className="h-6 w-px bg-white/10" />
          )}
          {creator && (
            <div className="flex flex-col">
              <span className="text-[8px] font-mono text-slate-400 uppercase tracking-widest">Model Creator</span>
              {sourceUrl ? (
                <a
                  href={sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[10px] font-bold text-purple-400 hover:underline hover:text-purple-300"
                >
                  {creator}
                </a>
              ) : (
                <span className="text-[10px] font-bold text-slate-300">
                  {creator}
                </span>
              )}
            </div>
          )}
        </div>

        {/* User guide popover helper */}
        <div className="relative group">
          <button className="flex items-center gap-1.5 px-3 py-2 bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white rounded-xl border border-white/10 hover:border-white/20 text-xs font-mono font-bold cursor-pointer transition-all shadow-md">
            <HelpCircle className="w-3.5 h-3.5 text-indigo-400" />
            <span>NAVIGATION GUIDE</span>
          </button>
          
          <div className="absolute right-0 top-11 bg-[#0c0d14]/95 border border-white/10 text-slate-300 p-4 rounded-xl shadow-2xl w-72 backdrop-blur-lg opacity-0 scale-95 pointer-events-none group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 origin-top-right z-50">
            <h4 className="text-xs font-bold text-white font-mono uppercase tracking-wider mb-2 pb-1 border-b border-white/10">
              Interactive Hotkeys & Controls
            </h4>
            <ul className="text-[10px] font-sans flex flex-col gap-2">
              <li className="flex justify-between">
                <span className="text-slate-500 font-mono">Orbit / Rotate:</span>
                <span className="text-slate-200 font-bold">Left Click + Drag</span>
              </li>
              <li className="flex justify-between">
                <span className="text-slate-500 font-mono">Pan Scene:</span>
                <span className="text-slate-200 font-bold">Right Click / Shift + Drag</span>
              </li>
              <li className="flex justify-between">
                <span className="text-slate-500 font-mono">Zoom View:</span>
                <span className="text-slate-200 font-bold">Scroll Wheel / Pinch Screen</span>
              </li>
              <li className="flex justify-between">
                <span className="text-slate-500 font-mono">Select Meshes:</span>
                <span className="text-slate-200 font-bold">Hover & Left-Click on parts</span>
              </li>
              <li className="flex justify-between">
                <span className="text-slate-500 font-mono">Place Pins:</span>
                <span className="text-slate-200 font-bold">Click any part of the mesh</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </header>
  );
}
