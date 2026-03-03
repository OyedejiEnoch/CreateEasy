'use client';

import { motion } from 'motion/react';
import { Layout, Type, Image as ImageIcon, Layers, MousePointer2, Sparkles, Hash, TrendingUp, Users, Link as LinkIcon, List, MoreHorizontal } from 'lucide-react';

export function ProductMockup() {
  return (
    <div className="relative w-full max-w-5xl mx-auto rounded-2xl border border-white/10 bg-[#0A0A0A] shadow-2xl overflow-hidden">
      {/* Mac window controls */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-[#111]">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-[#333]" />
          <div className="w-3 h-3 rounded-full bg-[#333]" />
          <div className="w-3 h-3 rounded-full bg-[#333]" />
        </div>
        
        <div className="mx-auto flex items-center gap-4 px-4 py-1.5 rounded-md bg-white/5">
           <div className="w-4 h-4 rounded-sm bg-white/20 flex items-center justify-center"><Sparkles className="w-3 h-3 text-white" /></div>
           <Type className="w-4 h-4 text-white/50" />
           <ImageIcon className="w-4 h-4 text-white/50" />
           <Layout className="w-4 h-4 text-white/50" />
        </div>
        
        <div className="flex items-center gap-1 ml-auto">
          <div className="w-6 h-6 rounded-full bg-pink-500 flex items-center justify-center text-[10px] font-bold text-white">J</div>
          <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center text-[10px] font-bold text-white -ml-2 border-2 border-[#111]">M</div>
          <div className="w-6 h-6 rounded-full bg-purple-500 flex items-center justify-center text-[10px] font-bold text-white -ml-2 border-2 border-[#111]">S</div>
          <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-[10px] font-bold text-white/50 ml-1">+</div>
        </div>
      </div>

      {/* Editor Body */}
      <div className="flex h-[500px] md:h-[600px] relative">
        {/* Dot grid background for the whole editor area */}
        <div className="absolute inset-0 z-0" style={{ backgroundImage: 'radial-gradient(circle at center, rgba(255,255,255,0.05) 1px, transparent 1px)', backgroundSize: '16px 16px' }} />
        
        {/* Main Content Area */}
        <div className="flex-1 relative z-10 p-4 md:p-8 flex items-center justify-center">
          
          {/* The Slide/Canvas */}
          <div className="w-full max-w-3xl flex flex-col md:flex-row gap-6">
            
            {/* Left side of slide (Text) */}
            <div className="flex-1 flex flex-col justify-center">
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-600 text-white text-xs font-medium w-fit mb-6"
              >
                <Sparkles className="w-3 h-3" />
                $7.5M seed raised with Accel & Square Peg →
              </motion.div>
              
              <motion.h2 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="text-4xl md:text-5xl font-display font-bold leading-tight mb-6"
              >
                Impactful<br/>stories. Made<br/>effortlessly.
              </motion.h2>
              
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
                className="text-white/40 max-w-sm text-sm"
              >
                CreateEasy is a modern format of presentations. Deliver impressive, interactive stories without the design guesswork!
              </motion.p>
            </div>

            {/* Right side of slide (UI Elements / Timeline) */}
            <div className="w-full md:w-[320px] relative mt-8 md:mt-0">
              
              {/* Command Menu / Input */}
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1 }}
                className="hidden md:flex absolute -top-12 left-0 right-0 h-10 bg-[#1A1A1A] border border-white/10 rounded-lg items-center px-3 gap-2"
              >
                <div className="w-4 h-4 rounded-sm bg-white/10 flex items-center justify-center text-[10px] text-white/50">/</div>
                <span className="text-sm text-white/30">Type "/" for shortcuts</span>
              </motion.div>

              {/* Blocks Menu */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.3 }}
                className="hidden md:block absolute top-0 -left-48 w-44 bg-[#111] border border-white/5 rounded-xl p-3 shadow-xl"
              >
                <div className="text-[10px] font-semibold text-white/40 uppercase tracking-wider mb-2 px-2 flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> Blocks
                </div>
                <div className="space-y-0.5">
                  {[
                    { icon: Layout, label: 'Cards' },
                    { icon: Hash, label: 'Numbers' },
                    { icon: TrendingUp, label: 'Trends' },
                    { icon: Users, label: 'People' },
                    { icon: LinkIcon, label: 'Embeds' },
                    { icon: List, label: 'Timeline', active: true },
                    { icon: MoreHorizontal, label: 'More' },
                  ].map((item) => (
                    <div key={item.label} className={`flex items-center justify-between px-2 py-1.5 rounded-md text-xs ${item.active ? 'bg-white/10 text-white' : 'text-white/60 hover:bg-white/5 hover:text-white'}`}>
                      <div className="flex items-center gap-2">
                        <item.icon className="w-3.5 h-3.5" />
                        {item.label}
                      </div>
                      <span className="text-white/20 text-[10px]">›</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Timeline Card */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.5 }}
                className="w-full h-full bg-[#1A1A1A] border border-white/10 rounded-xl p-5 shadow-2xl relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />
                
                <h3 className="text-lg font-medium mb-6 relative z-10">Our journey</h3>
                
                <div className="relative z-10 pl-4 border-l border-white/10 space-y-6">
                  <div className="relative">
                    <div className="absolute -left-[21px] top-1.5 w-2 h-2 rounded-full bg-white/20" />
                    <h4 className="text-sm font-medium text-white/80">All started here</h4>
                    <p className="text-[10px] text-white/40 mt-1 leading-relaxed">Everything starts with an idea. A spark that we just could not stop thinking about.</p>
                  </div>
                  
                  <div className="relative">
                    <div className="absolute -left-[21px] top-1.5 w-2 h-2 rounded-full bg-white border-2 border-[#1A1A1A]" />
                    <h4 className="text-sm font-medium text-white">Our founding hires</h4>
                    <div className="flex gap-2 mt-3">
                      <div className="w-8 h-8 rounded-md bg-blue-500/20 overflow-hidden">
                        <img src="https://picsum.photos/seed/face1/100/100" alt="Team" className="w-full h-full object-cover opacity-80" />
                      </div>
                      <div className="w-8 h-8 rounded-md bg-purple-500/20 overflow-hidden">
                        <img src="https://picsum.photos/seed/face2/100/100" alt="Team" className="w-full h-full object-cover opacity-80" />
                      </div>
                      <div className="w-8 h-8 rounded-md bg-pink-500/20 overflow-hidden">
                        <img src="https://picsum.photos/seed/face3/100/100" alt="Team" className="w-full h-full object-cover opacity-80" />
                      </div>
                    </div>
                  </div>
                  
                  <div className="relative">
                    <div className="absolute -left-[21px] top-1.5 w-2 h-2 rounded-full bg-white/20" />
                    <h4 className="text-sm font-medium text-white/80">Building our version 1</h4>
                    <p className="text-[10px] text-white/40 mt-1 leading-relaxed">We had the team now we were ready to...</p>
                  </div>
                </div>
              </motion.div>

            </div>
          </div>

          {/* Floating Cursors */}
          <Cursor name="Sarah" color="bg-blue-500" x="55%" y="25%" delay={2} />
          <Cursor name="Jessica" color="bg-pink-500" x="45%" y="60%" delay={2.5} />
          <Cursor name="Matty" color="bg-purple-600" x="30%" y="75%" delay={3} />
        </div>
        
        {/* Right Sidebar (Thumbnails) */}
        <div className="hidden md:flex w-16 border-l border-white/5 bg-[#0A0A0A] flex-col items-center py-4 gap-3 z-20">
          <div className="w-10 h-10 rounded-md bg-[#1A1A1A] border border-white/10 flex items-center justify-center text-[8px] text-white/30 text-center p-1 leading-tight">
            The future of storytelling
          </div>
          <div className="w-10 h-10 rounded-md bg-[#1A1A1A] border border-purple-500/50 flex items-center justify-center p-1 relative">
            <div className="absolute inset-0 border-2 border-purple-500 rounded-md" />
            <div className="w-full h-full bg-purple-500/20 rounded-sm" />
          </div>
          <div className="w-10 h-10 rounded-md bg-white/5 flex items-center justify-center text-white/30 hover:bg-white/10 hover:text-white transition-colors cursor-pointer">
            +
          </div>
        </div>
      </div>
    </div>
  );
}

function Cursor({ name, color, x, y, delay }: { name: string, color: string, x: string, y: string, delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 0, y: 0 }}
      animate={{ 
        opacity: 1, 
        x: [0, 30, -15, 0], 
        y: [0, -25, 15, 0] 
      }}
      transition={{ 
        opacity: { delay, duration: 0.5 },
        x: { delay, duration: 6, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" },
        y: { delay, duration: 5, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }
      }}
      className="absolute z-50 pointer-events-none hidden md:block"
      style={{ left: x, top: y }}
    >
      <MousePointer2 className={`w-4 h-4 ${color.replace('bg-', 'text-').replace('600', '400').replace('500', '400')} fill-current`} />
      <div className={`mt-1 px-2 py-0.5 rounded-full text-[10px] font-bold text-white ${color} w-fit shadow-lg`}>
        {name}
      </div>
    </motion.div>
  );
}
