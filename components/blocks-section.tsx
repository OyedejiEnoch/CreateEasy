'use client';

import { motion } from 'motion/react';
import { Sparkles, TrendingUp, Image as ImageIcon, BarChart3, Clock, ChevronDown, LayoutGrid } from 'lucide-react';

export function BlocksSection() {
  return (
    <section className="py-24 md:py-32 bg-black relative overflow-hidden border-t border-white/5">
      {/* Background radial gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-purple-900/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Header Area */}
        <div className="max-w-2xl mb-16 md:mb-24">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 text-purple-400 font-medium mb-6"
          >
            <Sparkles className="w-4 h-4" />
            <span className="tracking-wide uppercase text-sm">Introducing Blocks</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-display font-bold tracking-tight leading-[1.1] text-white"
          >
            A new, easy<br />way to create.
          </motion.h2>
        </div>

        {/* Bento Grid Area */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 auto-rows-[minmax(120px,auto)]">
          
          {/* Card 1: Inspiration Board (Tall) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-3 lg:row-span-3 bg-[#0A0A0A] border border-white/10 rounded-3xl p-6 shadow-2xl flex flex-col"
          >
            <div className="flex items-center gap-2 text-[10px] font-bold text-purple-400 uppercase tracking-wider mb-4">
              <ImageIcon className="w-3 h-3" /> Image Stack
            </div>
            <h3 className="text-xl font-medium mb-6 text-white">Inspiration board</h3>
            <div className="grid grid-cols-2 gap-3 flex-1">
              <div className="rounded-xl bg-blue-500/20 overflow-hidden h-32 lg:h-auto">
                <img src="https://picsum.photos/seed/arch1/300/400" className="w-full h-full object-cover opacity-80 hover:opacity-100 hover:scale-105 transition-all duration-500" alt="Mood 1" />
              </div>
              <div className="rounded-xl bg-orange-500/20 overflow-hidden h-32 lg:h-auto">
                <img src="https://picsum.photos/seed/arch2/300/400" className="w-full h-full object-cover opacity-80 hover:opacity-100 hover:scale-105 transition-all duration-500" alt="Mood 2" />
              </div>
              <div className="rounded-xl bg-emerald-500/20 overflow-hidden h-32 lg:h-auto">
                <img src="https://picsum.photos/seed/arch3/300/400" className="w-full h-full object-cover opacity-80 hover:opacity-100 hover:scale-105 transition-all duration-500" alt="Mood 3" />
              </div>
              <div className="rounded-xl bg-[#1A1A1A] flex items-center justify-center text-white/50 font-medium border border-white/5 text-xl h-32 lg:h-auto hover:bg-white/5 transition-colors cursor-pointer">
                +16
              </div>
            </div>
          </motion.div>

          {/* Middle Column Wrapper */}
          <div className="lg:col-span-5 lg:row-span-3 flex flex-col gap-6">
            
            {/* Top Row in Middle Column */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 flex-1">
              {/* Card 2: Big Stat */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="bg-[#0A0A0A] border border-white/10 rounded-3xl p-6 shadow-2xl flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <div className="px-1.5 py-0.5 rounded bg-purple-500/20 text-[10px] font-bold text-purple-400">MAU</div>
                    <span className="text-[10px] text-white/50 font-medium">JAN 2026</span>
                  </div>
                  <div className="flex items-center gap-1 text-[10px] text-white/40 bg-white/5 px-2 py-1 rounded-md cursor-pointer hover:bg-white/10 transition-colors">
                    Last 28 days <ChevronDown className="w-3 h-3" />
                  </div>
                </div>
                <div>
                  <div className="text-6xl font-display font-bold text-white tracking-tight mb-2">52k</div>
                  <div className="text-sm text-white/50 leading-snug">Marketing campaign<br/>effectiveness</div>
                </div>
                
                {/* Decorative chart line */}
                <div className="mt-6 h-12 w-full relative opacity-50">
                  <svg viewBox="0 0 100 30" className="w-full h-full overflow-visible" preserveAspectRatio="none">
                    <path d="M0,30 Q20,25 40,15 T80,10 T100,5" fill="none" stroke="rgba(168, 85, 247, 0.8)" strokeWidth="2" strokeLinecap="round" />
                    <path d="M0,30 Q20,25 40,15 T80,10 T100,5 L100,30 L0,30 Z" fill="url(#gradient)" opacity="0.2" />
                    <defs>
                      <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="rgba(168, 85, 247, 1)" />
                        <stop offset="100%" stopColor="rgba(168, 85, 247, 0)" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
              </motion.div>

              {/* Card 3: Profile */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="bg-[#0A0A0A] border border-white/10 rounded-3xl p-6 shadow-2xl flex flex-col justify-between"
              >
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl overflow-hidden border border-white/10 shrink-0 bg-orange-900/30">
                    <img src="https://picsum.photos/seed/portrait/100/100" className="w-full h-full object-cover mix-blend-luminosity opacity-80" alt="Creator" />
                  </div>
                  <div>
                    <h3 className="text-base font-medium text-white leading-tight">Amara<br/>Robinson</h3>
                    <p className="text-[10px] text-white/40 mt-1">amara@createeasy.com</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-2 mb-6 text-center border-y border-white/5 py-3">
                  <div>
                    <div className="text-[9px] text-white/40 mb-1 uppercase tracking-wider">Join Date</div>
                    <div className="text-xs font-medium text-white">18 Jan 2022</div>
                  </div>
                  <div>
                    <div className="text-[9px] text-white/40 mb-1 uppercase tracking-wider">Posts Made</div>
                    <div className="text-xs font-medium text-white">72</div>
                  </div>
                  <div>
                    <div className="text-[9px] text-white/40 mb-1 uppercase tracking-wider">Total Reach</div>
                    <div className="text-xs font-medium text-white">289k</div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2 text-white/60">
                      <div className="w-4 h-4 rounded bg-white/10 flex items-center justify-center text-[8px]">IG</div> Peter & Morgan
                    </div>
                    <div className="text-white/80 font-medium">$18,294.00</div>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2 text-white/60">
                      <div className="w-4 h-4 rounded bg-white/10 flex items-center justify-center text-[8px]">TT</div> Shasha Co
                    </div>
                    <div className="text-white/80 font-medium">$24,195.00</div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Bottom Row in Middle Column (Integrations) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-4 flex items-center gap-4 shadow-xl hover:bg-white/5 transition-colors cursor-pointer"
              >
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <LayoutGrid className="w-5 h-5 text-white/80" />
                </div>
                <div>
                  <div className="text-sm font-medium text-white">Website Playground</div>
                  <div className="text-[10px] text-white/40">www.figma.com</div>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
                className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-4 flex items-center gap-4 shadow-xl hover:bg-white/5 transition-colors cursor-pointer"
              >
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <span className="font-serif font-bold text-white text-lg">N</span>
                </div>
                <div>
                  <div className="text-sm font-medium text-white">Road map planning v2.0</div>
                  <div className="text-[10px] text-white/40">www.notion.com</div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right Column Wrapper */}
          <div className="lg:col-span-4 lg:row-span-3 flex flex-col gap-6">
            
            {/* Card 4: Traffic Source */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7 }}
              className="bg-[#0A0A0A] border border-white/10 rounded-3xl p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2 text-[10px] font-bold text-purple-400 uppercase tracking-wider">
                  <BarChart3 className="w-3 h-3" /> Stats
                </div>
                <div className="flex items-center gap-1 text-[10px] text-white/40 bg-white/5 px-2 py-1 rounded-md cursor-pointer hover:bg-white/10 transition-colors">
                  March <ChevronDown className="w-3 h-3" />
                </div>
              </div>
              
              <h3 className="text-xl font-medium mb-6 text-white">Traffic source</h3>
              
              {/* Segmented Bar */}
              <div className="flex h-1.5 w-full rounded-full overflow-hidden mb-8 bg-white/10">
                <div className="h-full bg-pink-500 w-[45%]" />
                <div className="h-full bg-blue-500 w-[30%]" />
                <div className="h-full bg-emerald-500 w-[15%]" />
                <div className="h-full bg-yellow-500 w-[10%]" />
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3 text-white/80">
                    <div className="w-2 h-2 rounded-full bg-pink-500" /> Instagram
                  </div>
                  <div className="flex items-center gap-6">
                    <span className="text-white/60">12,480</span>
                    <span className="text-emerald-400 text-[10px] w-8 text-right">▲ +26%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3 text-white/80">
                    <div className="w-2 h-2 rounded-full bg-blue-500" /> Facebook
                  </div>
                  <div className="flex items-center gap-6">
                    <span className="text-white/60">6,532</span>
                    <span className="text-emerald-400 text-[10px] w-8 text-right">▲ +17%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3 text-white/80">
                    <div className="w-2 h-2 rounded-full bg-emerald-500" /> Organic
                  </div>
                  <div className="flex items-center gap-6">
                    <span className="text-white/60">3,290</span>
                    <span className="text-white/30 text-[10px] w-8 text-right">-9%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3 text-white/80">
                    <div className="w-2 h-2 rounded-full bg-yellow-500" /> TikTok
                  </div>
                  <div className="flex items-center gap-6">
                    <span className="text-white/60">928</span>
                    <span className="text-emerald-400 text-[10px] w-8 text-right">▲ +10%</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Card 5: Timeline */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 }}
              className="bg-[#0A0A0A] border border-white/10 rounded-3xl p-6 shadow-2xl flex-1"
            >
              <div className="flex items-center gap-2 text-[10px] font-bold text-purple-400 uppercase tracking-wider mb-6">
                <Clock className="w-3 h-3" /> Timeline
              </div>
              <h3 className="text-xl font-medium mb-8 text-white">Our journey</h3>
              
              <div className="relative pl-5 border-l border-white/10 space-y-8">
                <div className="relative">
                  <div className="absolute -left-[25px] top-1.5 w-2 h-2 rounded-full bg-white/20" />
                  <h4 className="text-sm font-medium text-white/90">All started here</h4>
                  <p className="text-[10px] text-white/40 mt-1.5 leading-relaxed">Everything starts with an idea. A spark that we just could not stop thinking about building.</p>
                </div>
                
                <div className="relative">
                  <div className="absolute -left-[25px] top-1.5 w-2 h-2 rounded-full bg-white border-2 border-[#0A0A0A]" />
                  <h4 className="text-sm font-medium text-white">First concept</h4>
                  <div className="mt-3 rounded-xl overflow-hidden h-24 bg-white/5 border border-white/10">
                     <img src="https://picsum.photos/seed/concept/300/150" className="w-full h-full object-cover opacity-80 mix-blend-luminosity hover:mix-blend-normal transition-all" alt="Concept" />
                  </div>
                </div>
                
                <div className="relative">
                  <div className="absolute -left-[25px] top-1.5 w-2 h-2 rounded-full bg-white/20" />
                  <h4 className="text-sm font-medium text-white/90">When things got serious</h4>
                  <p className="text-[10px] text-white/40 mt-1.5 leading-relaxed">Went from just an idea to actually building the core product.</p>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
