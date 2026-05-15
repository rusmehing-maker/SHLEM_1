import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, RotateCcw, Palette } from 'lucide-react';
import { cn } from '../../lib/utils';

interface SceneOverlayProps {
  color: string;
  setColor: (c: string) => void;
  scale: number;
  setScale: (s: number) => void;
}

const COLORS = ['#FFFFFF', '#00A3FF', '#FF0055', '#7000FF', '#00FF47'];

export function SceneOverlay({ color, setColor, scale, setScale }: SceneOverlayProps) {
  return (
    <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-6">
      {/* Header Info */}
      <div className="flex justify-between items-start">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="tech-bg tech-border p-4"
        >
          <h2 className="font-mono text-xs tracking-widest uppercase opacity-50 mb-1">Active Model</h2>
          <h1 className="text-xl font-medium">PROTO_ENTITY_01</h1>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="tech-bg tech-border p-4 text-right"
        >
          <h2 className="font-mono text-xs tracking-widest uppercase opacity-50 mb-1">Status</h2>
          <div className="flex items-center gap-2 justify-end">
            <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            <span className="font-mono text-xs uppercase">Rendering Engine Active</span>
          </div>
        </motion.div>
      </div>

      {/* Controls */}
      <div className="flex justify-between items-end pointer-events-auto">
        <div className="flex flex-col gap-4">
          <div className="tech-bg tech-border p-4 flex flex-col gap-3">
            <span className="font-mono text-[10px] uppercase opacity-50">Customization</span>
            <div className="flex gap-2">
              {COLORS.map((c) => (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  className={cn(
                    "w-6 h-6 rounded-sm border border-white/20 transition-transform hover:scale-110 active:scale-95",
                    color === c && "ring-2 ring-white ring-offset-2 ring-offset-[#050505]"
                  )}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </div>
          
          <div className="tech-bg tech-border p-4 flex items-center gap-6">
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setScale(Math.max(0.5, scale - 0.1))}
                className="p-2 hover:bg-white/10 active:scale-90 transition-all"
              >
                <Minus size={16} />
              </button>
              <div className="flex flex-col items-center min-w-[40px]">
                <span className="font-mono text-[10px] uppercase opacity-50">Scale</span>
                <span className="font-mono text-xs">{scale.toFixed(1)}</span>
              </div>
              <button 
                onClick={() => setScale(Math.min(2, scale + 0.1))}
                className="p-2 hover:bg-white/10 active:scale-90 transition-all"
              >
                <Plus size={16} />
              </button>
            </div>
            
            <div className="w-[1px] h-8 bg-white/10" />
            
            <button 
              onClick={() => { setColor('#FFFFFF'); setScale(1); }}
              className="p-2 hover:bg-white/10 active:rotate-180 transition-all duration-500"
            >
              <RotateCcw size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
