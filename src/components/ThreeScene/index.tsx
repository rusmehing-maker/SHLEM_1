import React, { useState, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment } from '@react-three/drei';
import { ModelViewer } from './ModelViewer';
import { SceneOverlay } from './SceneOverlay';
import { motion } from 'framer-motion';

export function ThreeScene() {
  const [color, setColor] = useState('#FFFFFF');
  const [scale, setScale] = useState(1);
  
  // A default GLTF model to show on home screen
  const defaultModel = 'https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/DamagedHelmet/glTF-Binary/DamagedHelmet.glb';

  return (
    <section id="viz" className="relative w-full h-[80vh] overflow-hidden tech-border mt-20">
      <div className="absolute inset-0 tech-grid opacity-20 pointer-events-none" />
      
      <div className="w-full h-full">
        <Canvas shadows dpr={[1, 2]}>
          <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={50} />
          <Suspense fallback={null}>
            <ModelViewer modelUrl={defaultModel} customColor={color} scale={scale} />
            <Environment preset="city" />
          </Suspense>
          <OrbitControls 
            enablePan={false} 
            minDistance={2} 
            maxDistance={10}
            makeDefault 
          />
        </Canvas>
      </div>

      <SceneOverlay 
        color={color} 
        setColor={setColor} 
        scale={scale} 
        setScale={setScale} 
      />

      {/* Loading indicator */}
      <Suspense fallback={
        <div className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-md">
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 border-2 border-white/20 border-t-blue-500 rounded-full animate-spin" />
            <span className="font-mono text-xs uppercase tracking-widest">Loading Neural Matrix...</span>
          </div>
        </div>
      }>
      </Suspense>
    </section>
  );
}
