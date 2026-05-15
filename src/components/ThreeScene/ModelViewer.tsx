import React, { useEffect, useRef, useState } from 'react';
import { useGLTF, Environment, ContactShadows, PresentationControls, Stage } from '@react-three/drei';
import * as THREE from 'three';

interface ModelViewerProps {
  modelUrl: string;
  customColor?: string;
  scale?: number;
  rotationSpeed?: number;
}

export function ModelViewer({ modelUrl, customColor, scale = 1, rotationSpeed = 0.5 }: ModelViewerProps) {
  const { scene } = useGLTF(modelUrl);
  const meshRef = useRef<THREE.Group>(null);

  useEffect(() => {
    if (scene && customColor) {
      scene.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          // Only apply to meshes that look like they should be colored
          // (Simple logic: if it has a material, swap color)
          if (child.material) {
            child.material = child.material.clone();
            child.material.color.set(customColor);
            child.material.roughness = 0.2;
            child.material.metalness = 0.8;
          }
        }
      });
    }
  }, [scene, customColor]);

  return (
    <Stage environment="city" intensity={0.6}>
      <primitive 
        object={scene} 
        scale={scale} 
        ref={meshRef}
      />
    </Stage>
  );
}

// Pre-load default abstract model if needed
// useGLTF.preload('https://vazxmixjsiawhamofees.supabase.co/storage/v1/object/public/models/abstract-1/model.gltf')
