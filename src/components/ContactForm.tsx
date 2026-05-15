import React, { useState, useRef } from 'react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from '../lib/firebase';
import { OperationType, MessageStatus } from '../types';
import { handleFirestoreError, cn } from '../lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Upload, FileCheck, Loader2 } from 'lucide-react';

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      message: formData.get('message') as string,
    };

    try {
      let attachmentUrl = '';
      
      // 1. Upload File if present
      if (file) {
        const fileRef = ref(storage, `attachments/${Date.now()}_${file.name}`);
        const uploadResult = await uploadBytes(fileRef, file);
        attachmentUrl = await getDownloadURL(uploadResult.ref);
      }

      // 2. Save Message to Firestore
      await addDoc(collection(db, 'messages'), {
        ...data,
        attachmentUrl,
        status: MessageStatus.PENDING,
        createdAt: serverTimestamp(),
      });

      setIsSuccess(true);
      (e.target as HTMLFormElement).reset();
      setFile(null);
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'messages');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 px-6 max-w-4xl mx-auto border-t tech-border">
      <div className="text-center mb-16">
        <h3 className="font-mono text-xs uppercase tracking-widest text-blue-500 mb-2">Inquiry Channel</h3>
        <h2 className="text-4xl font-medium mb-4">ESTABLISH_LINK</h2>
        <p className="text-sm opacity-50 font-mono">Send your technical specifications (TZ) for a custom 3D virtualization project.</p>
      </div>

      <AnimatePresence>
        {isSuccess ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="tech-bg tech-border p-12 text-center"
          >
            <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
              <FileCheck className="text-green-500" size={32} />
            </div>
            <h4 className="text-2xl font-medium mb-2">TRANSFER_COMPLETE</h4>
            <p className="opacity-50 text-sm mb-8">Specification packets received. Our engineering team will review your request shortly.</p>
            <button 
              onClick={() => setIsSuccess(false)}
              className="tech-bg tech-border px-8 py-3 uppercase font-mono text-xs hover:bg-white/5 transition-all"
            >
              Start_New_Session
            </button>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="font-mono text-[10px] uppercase opacity-40 px-1">Operator Name</label>
                <input 
                  required
                  name="name"
                  type="text" 
                  placeholder="ID_001"
                  className="w-full tech-bg tech-border p-4 font-mono text-sm focus:outline-none focus:border-blue-500/50 transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="font-mono text-[10px] uppercase opacity-40 px-1">Digital Address</label>
                <input 
                  required
                  name="email"
                  type="email" 
                  placeholder="operator@network.local"
                  className="w-full tech-bg tech-border p-4 font-mono text-sm focus:outline-none focus:border-blue-500/50 transition-colors"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="font-mono text-[10px] uppercase opacity-40 px-1">Project Brief / Metadata</label>
              <textarea 
                required
                name="message"
                rows={4}
                placeholder="Initialize message summary..."
                className="w-full tech-bg tech-border p-4 font-mono text-sm focus:outline-none focus:border-blue-500/50 transition-colors resize-none"
              />
            </div>

            <div className="space-y-2">
              <label className="font-mono text-[10px] uppercase opacity-40 px-1">Specification Asset (PDF/DOCX/TZ)</label>
              <div 
                onClick={() => fileInputRef.current?.click()}
                className={cn(
                  "w-full tech-bg tech-border border-dashed p-8 cursor-pointer hover:bg-white/5 transition-all flex flex-col items-center justify-center gap-3",
                  file && "bg-white/5 border-blue-500/50"
                )}
              >
                <input 
                  type="file" 
                  ref={fileInputRef}
                  className="hidden" 
                  onChange={(e) => setFile(e.target.files?.[0] || null)}
                />
                {file ? (
                  <>
                    <FileCheck className="text-blue-500" />
                    <span className="text-sm font-mono truncate max-w-md">{file.name}</span>
                    <span className="text-[10px] opacity-40 uppercase">Ready_for_upload</span>
                  </>
                ) : (
                  <>
                    <Upload className="opacity-30" />
                    <span className="text-sm font-mono opacity-50 uppercase">Inject_TZ_File</span>
                    <span className="text-[10px] opacity-20 uppercase tracking-tighter">Drag-and-drop or click to locate</span>
                  </>
                )}
              </div>
            </div>

            <button 
              disabled={isSubmitting}
              type="submit"
              className="w-full tech-bg tech-border py-6 flex items-center justify-center gap-3 group hover:bg-blue-500/10 transition-all disabled:opacity-50"
            >
              {isSubmitting ? (
                <Loader2 className="animate-spin" size={20} />
              ) : (
                <>
                  <span className="font-mono text-sm uppercase tracking-widest">Execute_Transmission</span>
                  <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </>
              )}
            </button>
          </form>
        )}
      </AnimatePresence>
    </section>
  );
}
