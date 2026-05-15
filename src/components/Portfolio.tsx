import React, { useState, useEffect } from 'react';
import { collection, query, orderBy, getDocs, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Project, OperationType } from '../types';
import { handleFirestoreError } from '../lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Layers, Search, Plus } from 'lucide-react';

export function Portfolio() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [externUrl, setExternUrl] = useState('');

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const q = query(collection(db, 'projects'), orderBy('createdAt', 'desc'));
      const querySnapshot = await getDocs(q);
      const data = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Project[];
      setProjects(data);
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'projects');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleExternalLoad = (e: React.FormEvent) => {
    e.preventDefault();
    if (!externUrl) return;
    // For demonstration, we could temporarily inject this into the local list
    // or just console log. The user asked for "possibility to load by link".
    window.location.hash = 'viz'; // Scroll back to visualizer
    // We would ideally communicate this URL to the ThreeScene component.
    // I'll add a simple global state or event for this later.
    alert(`Loading external model: ${externUrl}`);
  };

  return (
    <section id="portfolio" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div>
          <h3 className="font-mono text-xs uppercase tracking-widest text-blue-500 mb-2">Selected Works</h3>
          <h2 className="text-4xl font-medium">MODULAR_ARCHIVE</h2>
        </div>
        
        <form onSubmit={handleExternalLoad} className="flex gap-2 w-full md:w-auto">
          <input 
            type="url" 
            placeholder="External GLTF URL" 
            className="flex-1 tech-bg tech-border px-4 py-2 text-sm font-mono focus:outline-none focus:border-blue-500/50 transition-colors"
            value={externUrl}
            onChange={(e) => setExternUrl(e.target.value)}
          />
          <button className="tech-bg tech-border px-4 py-2 hover:bg-white/5 active:scale-95 transition-all text-xs uppercase font-mono tracking-tighter">
            Initialize_Link
          </button>
        </form>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1">
        {loading ? (
          Array(3).fill(0).map((_, i) => (
            <div key={i} className="aspect-square tech-bg tech-border animate-pulse" />
          ))
        ) : projects.length === 0 ? (
          <div className="col-span-full py-20 tech-bg tech-border flex flex-col items-center justify-center text-center px-6">
            <Layers className="opacity-10 mb-4" size={64} />
            <p className="font-mono text-xs uppercase opacity-50">Archive is currently empty.</p>
            <p className="text-sm opacity-30 mt-2">Add projects through the management console.</p>
          </div>
        ) : (
          projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="group relative aspect-square tech-bg tech-border overflow-hidden cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
                <span className="font-mono text-[10px] uppercase text-blue-400 mb-1">{project.category}</span>
                <h4 className="text-xl font-medium mb-3">{project.title}</h4>
                <div className="flex gap-4">
                  <button className="flex items-center gap-2 text-xs uppercase font-mono hover:text-blue-400 transition-colors">
                    <Search size={14} /> View
                  </button>
                  <a 
                    href={project.modelUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-xs uppercase font-mono hover:text-blue-400 transition-colors"
                  >
                    <ExternalLink size={14} /> Source
                  </a>
                </div>
              </div>
              {/* Asset representation (Placeholder since we don't have thumbnails) */}
              <div className="absolute inset-0 flex items-center justify-center p-12 opacity-20 group-hover:scale-110 transition-transform">
                <div className="w-full h-full border border-dashed border-white/20 rounded-full flex items-center justify-center">
                  <Layers size={48} className="text-white/40" />
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </section>
  );
}
