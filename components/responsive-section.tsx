'use client';

import { useState, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { motion } from 'motion/react';
import { Sparkles, Smartphone, Monitor } from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function ResponsiveSection() {
  const [view, setView] = useState<'mobile' | 'desktop'>('mobile');
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.from('.responsive-element', {
      y: 40,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 80%',
      }
    });
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="py-24 md:py-32 bg-black relative border-t border-white/5 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="bg-[#0A0A0A] border border-white/10 rounded-[40px] p-8 md:p-16 relative overflow-hidden">
          
          {/* Background Glow */}
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-purple-900/10 rounded-full blur-[100px] pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative z-10">
            
            {/* Left Content */}
            <div className="responsive-element lg:col-span-5">
              <div className="flex items-center justify-between mb-8">
                <div className="inline-flex items-center gap-2 text-purple-400 font-medium">
                  <Sparkles className="w-4 h-4" />
                  <span className="tracking-wide uppercase text-sm">Omnichannel</span>
                </div>
                
                {/* Mobile Toggle (visible only on small screens) */}
                <div className="flex items-center bg-[#111] border border-white/10 rounded-lg p-1 lg:hidden">
                  <button 
                    onClick={() => setView('mobile')}
                    className={`p-2 rounded-md transition-colors ${view === 'mobile' ? 'bg-white/10 text-white' : 'text-white/40 hover:text-white/80'}`}
                  >
                    <Smartphone className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => setView('desktop')}
                    className={`p-2 rounded-md transition-colors ${view === 'desktop' ? 'bg-white/10 text-white' : 'text-white/40 hover:text-white/80'}`}
                  >
                    <Monitor className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tight leading-[1.1] text-white mb-6">
                Perfect everywhere.<br />Every time.
              </h2>
              <p className="text-white/50 text-lg leading-relaxed max-w-md mb-10">
                CreateEasy automatically adapts your content for any screen size or platform format. From vertical short-form video to wide-screen presentations, your message always looks native.
              </p>

              {/* Desktop Toggle (visible only on lg) */}
              <div className="hidden lg:flex items-center gap-4">
                <div className="flex items-center bg-[#111] border border-white/10 rounded-lg p-1">
                  <button 
                    onClick={() => setView('mobile')}
                    className={`flex items-center gap-2 px-6 py-2.5 rounded-md transition-colors text-sm font-medium ${view === 'mobile' ? 'bg-white/10 text-white' : 'text-white/40 hover:text-white/80'}`}
                  >
                    <Smartphone className="w-4 h-4" /> Mobile
                  </button>
                  <button 
                    onClick={() => setView('desktop')}
                    className={`flex items-center gap-2 px-6 py-2.5 rounded-md transition-colors text-sm font-medium ${view === 'desktop' ? 'bg-white/10 text-white' : 'text-white/40 hover:text-white/80'}`}
                  >
                    <Monitor className="w-4 h-4" /> Desktop
                  </button>
                </div>
              </div>
            </div>

            {/* Right Mockup (Bleeding off edge on desktop) */}
            <div className="responsive-element lg:col-span-7 relative h-[600px] flex items-center justify-center lg:justify-start lg:translate-x-10">
              <motion.div 
                layout
                transition={{ type: "spring", bounce: 0.2, duration: 0.8 }}
                className={`bg-[#111] border border-white/10 rounded-[32px] overflow-hidden shadow-2xl flex ${view === 'mobile' ? 'flex-col w-[320px] h-[580px]' : 'flex-col md:flex-row w-full max-w-[800px] h-auto md:h-[450px]'}`}
              >
                {/* Image Area */}
                <motion.div 
                  layout
                  className={`relative ${view === 'mobile' ? 'w-full h-[240px]' : 'w-full md:w-[320px] h-[240px] md:h-full shrink-0'}`}
                >
                  <img src="https://picsum.photos/seed/creator/800/800" className="w-full h-full object-cover" alt="Creator Workspace" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-transparent to-transparent opacity-80" />
                </motion.div>

                {/* Content Area */}
                <motion.div 
                  layout
                  className={`flex flex-col justify-center p-6 md:p-10 ${view === 'mobile' ? 'flex-1' : 'flex-1'}`}
                >
                  <motion.h3 layout className="text-2xl md:text-3xl font-display font-medium text-white mb-2 leading-tight">
                    Monthly <span className="text-white/40">content<br/>performance</span>
                  </motion.h3>
                  
                  <motion.div layout className="text-[10px] text-white/40 mb-6 uppercase tracking-wider">
                    Improvement vs last month
                  </motion.div>

                  <motion.div layout className="space-y-5">
                    <div className="flex items-start gap-4 border-b border-white/5 pb-5">
                      <div className="w-16 shrink-0">
                        <div className="text-[9px] text-purple-400 font-bold tracking-wider mb-1">REACH</div>
                        <div className="text-xl text-white font-medium">48%</div>
                      </div>
                      <p className="text-[11px] text-white/50 leading-relaxed flex-1">
                        By utilizing AI-generated hooks, we were able to increase our top-of-funnel reach dramatically across all platforms.
                      </p>
                    </div>

                    <div className="flex items-start gap-4 border-b border-white/5 pb-5">
                      <div className="w-16 shrink-0">
                        <div className="text-[9px] text-emerald-400 font-bold tracking-wider mb-1">ENGAGE</div>
                        <div className="text-xl text-white font-medium">35%</div>
                      </div>
                      <p className="text-[11px] text-white/50 leading-relaxed flex-1">
                        Interactive carousels and polls generated higher engagement rates compared to static image posts.
                      </p>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-16 shrink-0">
                        <div className="text-[9px] text-blue-400 font-bold tracking-wider mb-1">CONVERT</div>
                        <div className="text-xl text-white font-medium">23%</div>
                      </div>
                      <p className="text-[11px] text-white/50 leading-relaxed flex-1">
                        Clearer call-to-actions in the generated copy led to a significant bump in newsletter signups.
                      </p>
                    </div>
                  </motion.div>
                </motion.div>
              </motion.div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
