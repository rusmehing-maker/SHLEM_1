import React, { useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ThreeScene } from './components/ThreeScene';
import { Portfolio } from './components/Portfolio';
import { ContactForm } from './components/ContactForm';
import { Boxes, Cuboid as Cube, Mail, Layers, Zap } from 'lucide-react';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="min-h-screen font-sans selection:bg-blue-500/30">
      {/* Scroll Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-[2px] bg-blue-500 z-50 origin-left" 
        style={{ scaleX }} 
      />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-black/50 backdrop-blur-md border-b tech-border px-8 py-6 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 tech-border flex items-center justify-center bg-white/5">
            <Cube size={18} className="text-white" />
          </div>
          <span className="font-mono text-xs uppercase tracking-[0.3em] font-medium hidden sm:inline">Lumina_3D</span>
        </div>
        
        <div className="flex items-center gap-8">
          {[
            { id: 'viz', label: 'Visualize', icon: Zap },
            { id: 'portfolio', label: 'Archive', icon: Layers },
            { id: 'contact', label: 'Uplink', icon: Mail }
          ].map((item) => (
            <a 
              key={item.id}
              href={`#${item.id}`}
              className="group flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest opacity-60 hover:opacity-100 transition-opacity"
            >
              <item.icon size={12} className="group-hover:text-blue-400 transition-colors" />
              <span className="hidden md:inline">{item.label}</span>
            </a>
          ))}
        </div>
      </nav>

      <main className="pt-24 space-y-24">
        {/* Hero Section */}
        <section className="px-6 max-w-7xl mx-auto pt-20">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col gap-6"
          >
            <div className="flex items-center gap-4">
              <div className="h-[1px] w-12 bg-blue-500" />
              <span className="font-mono text-xs tracking-widest uppercase text-blue-500">System_Initialization_v2.4.0</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-light tracking-tighter leading-[0.9]">
              HYPER_REAL <br />
              <span className="opacity-30 italic font-serif">VISUALIZATION</span>
            </h1>
            <p className="max-w-xl text-lg opacity-40 leading-relaxed font-light">
              Architecting digital environments through physically correct rendering 
              and real-time three-dimensional synthesis for the next generation.
            </p>
          </motion.div>
        </section>

        {/* 3D Scene */}
        <ThreeScene />

        {/* Portfolio */}
        <Portfolio />

        {/* Contact Form */}
        <ContactForm />
      </main>

      {/* Footer */}
      <footer className="py-20 px-6 border-t tech-border">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12 text-center md:text-left">
          <div className="space-y-4">
            <div className="flex items-center gap-3 justify-center md:justify-start">
              <Cube size={20} />
              <span className="font-mono text-xs uppercase tracking-[0.2em]">Lumina_3D_Studio</span>
            </div>
            <p className="font-mono text-[10px] uppercase opacity-30 max-w-xs">
              All visual synthesis operations are processed through our local neural fabric.
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-20">
            <div className="space-y-4">
              <h5 className="font-mono text-[10px] uppercase opacity-20">Network</h5>
              <ul className="space-y-2 font-mono text-xs uppercase opacity-50">
                <li><a href="#" className="hover:text-blue-400">GitHub</a></li>
                <li><a href="#" className="hover:text-blue-400">Behance</a></li>
                <li><a href="#" className="hover:text-blue-400">X_Corp</a></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h5 className="font-mono text-[10px] uppercase opacity-20">Protocol</h5>
              <ul className="space-y-2 font-mono text-xs uppercase opacity-50">
                <li><a href="#" className="hover:text-blue-400">Privacy</a></li>
                <li><a href="#" className="hover:text-blue-400">Security</a></li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t tech-border flex justify-between items-center">
          <span className="font-mono text-[10px] opacity-20 uppercase">© 2026 Lumina.3D // [55.7558° N, 37.6173° E]</span>
          <div className="flex gap-4">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
            <span className="font-mono text-[10px] uppercase opacity-50">Node_Status: Online</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

