'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Sparkles, Figma, Twitter, Slack, Youtube, Instagram, Trello, Github } from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function BentoFeatures() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.from('.bento-card', {
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 80%',
      }
    });
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="py-24 bg-black relative border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[1000px] mx-auto">
          
          {/* Top Full-Width Card */}
          <div className="bento-card md:col-span-2 bg-[#0A0A0A] border border-white/10 rounded-[32px] overflow-hidden flex flex-col md:flex-row items-center">
            <div className="p-10 md:p-16 flex-1">
              <div className="text-[10px] font-bold text-purple-400 uppercase tracking-wider mb-4">
                Visualise Info
              </div>
              <h3 className="text-3xl md:text-5xl font-display font-medium text-white mb-6 leading-tight">
                Data-driven content strategy at your fingertips
              </h3>
              <p className="text-white/50 text-lg max-w-md">
                CreateEasy's analytics blocks are carefully crafted to help you distill powerful insights from your audience data - no matter how complex.
              </p>
            </div>
            
            {/* Chart Graphic Area */}
            <div className="flex-1 w-full h-full min-h-[350px] relative p-8 flex items-center justify-center">
              {/* Fake Chart UI */}
              <div className="w-full max-w-md bg-[#111] border border-white/5 rounded-2xl p-6 shadow-2xl relative z-10">
                <div className="flex justify-between items-center mb-8">
                  <div className="flex items-center gap-2">
                    <div className="px-1.5 py-0.5 rounded bg-purple-500/20 text-[10px] font-bold text-purple-400">MAU</div>
                    <span className="text-[10px] text-white/50 font-medium">JAN 2026</span>
                  </div>
                  <div className="flex gap-2">
                    <div className="text-[10px] text-white/40 bg-white/5 px-2 py-1 rounded-md">Daily active users</div>
                    <div className="text-[10px] text-white/40 bg-white/5 px-2 py-1 rounded-md">Last 28 days</div>
                  </div>
                </div>
                
                <div className="flex items-end gap-4 mb-8">
                  <div className="text-5xl font-display font-bold text-white tracking-tight">5.24k</div>
                  <div className="text-emerald-400 text-sm font-medium mb-1 flex items-center">▲ 25%</div>
                </div>

                {/* SVG Line Chart */}
                <div className="h-32 w-full relative">
                  {/* Grid lines */}
                  <div className="absolute inset-0 flex flex-col justify-between">
                    {[1,2,3,4].map(i => <div key={i} className="w-full border-t border-white/5 h-0" />)}
                  </div>
                  {/* Dashed line (previous period) */}
                  <svg viewBox="0 0 100 40" className="absolute inset-0 w-full h-full overflow-visible" preserveAspectRatio="none">
                    <path d="M0,35 L10,30 L20,32 L30,25 L40,28 L50,20 L60,22 L70,15 L80,18 L90,10 L100,12" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1" strokeDasharray="2,2" />
                  </svg>
                  {/* Solid line (current period) */}
                  <svg viewBox="0 0 100 40" className="absolute inset-0 w-full h-full overflow-visible" preserveAspectRatio="none">
                    <path d="M0,38 L10,35 L20,25 L30,25 L40,15 L50,18 L60,5 L70,12 L80,2 L90,8 L100,0" fill="none" stroke="rgba(168, 85, 247, 1)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
              
              {/* Background gradient blur */}
              <div className="absolute top-1/2 right-0 -translate-y-1/2 w-64 h-64 bg-purple-600/10 rounded-full blur-[80px]" />
            </div>
          </div>

          {/* Bottom Left Card */}
          <div className="bento-card bg-[#0A0A0A] border border-white/10 rounded-[32px] overflow-hidden flex flex-col">
            {/* Visual Area */}
            <div className="h-[320px] relative flex items-center justify-center p-8 overflow-hidden">
              {/* Background Chart (Faded) */}
              <div className="absolute left-4 bottom-12 w-64 bg-[#111] border border-white/5 rounded-2xl p-5 shadow-xl opacity-40 scale-90 origin-bottom-left blur-[1px]">
                 <div className="text-3xl font-display font-bold text-white mb-4">5.24k</div>
                 <svg viewBox="0 0 100 30" className="w-full h-16 overflow-visible" preserveAspectRatio="none">
                    <path d="M0,25 L20,20 L40,10 L60,15 L80,5 L100,0" fill="none" stroke="rgba(168, 85, 247, 1)" strokeWidth="2" />
                 </svg>
              </div>
              
              {/* Foreground Chart (Bar Chart) */}
              <div className="relative z-10 w-full max-w-[260px] bg-[#1A1A1A] border border-white/10 rounded-2xl p-5 shadow-2xl ml-16">
                <div className="flex justify-between items-center mb-6">
                  <div className="text-sm font-medium text-white">App users</div>
                  <div className="text-[9px] text-white/40 bg-white/5 px-2 py-1 rounded-md">Last 28 days</div>
                </div>
                
                {/* Bar Chart */}
                <div className="flex items-end justify-between h-24 mb-6 gap-1.5">
                  {[40, 60, 100, 45, 30, 70, 40, 85].map((h, i) => (
                    <div key={i} className="w-full bg-purple-500 rounded-sm relative group" style={{ height: `${h}%` }}>
                      {h === 100 && <div className="absolute -top-5 left-1/2 -translate-x-1/2 text-[9px] text-white font-medium">1.2k</div>}
                    </div>
                  ))}
                </div>
                
                <div className="grid grid-cols-3 gap-2 border-t border-white/5 pt-4">
                  <div>
                    <div className="text-lg font-bold text-white">5.24k</div>
                    <div className="text-[8px] text-white/40 uppercase mt-1">Monthly Active</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-white">194</div>
                    <div className="text-[8px] text-white/40 uppercase mt-1">Daily Active</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-emerald-400">+24%</div>
                    <div className="text-[8px] text-white/40 uppercase mt-1">Vs Last Month</div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Text Area */}
            <div className="p-10 pt-0 mt-auto">
              <div className="text-[10px] font-bold text-purple-400 uppercase tracking-wider mb-4">
                Customise
              </div>
              <h3 className="text-2xl md:text-3xl font-display font-medium text-white mb-4 leading-tight">
                Easy to customise.<br/>Hard to get wrong.
              </h3>
              <p className="text-white/50 text-sm leading-relaxed">
                Blocks are responsive and designed to be customised easily. No matter how you edit, they will always look stunning.
              </p>
            </div>
          </div>

          {/* Bottom Right Card */}
          <div className="bento-card bg-[#0A0A0A] border border-white/10 rounded-[32px] overflow-hidden flex flex-col">
            {/* Visual Area (App Icons Grid) */}
            <div className="h-[320px] relative flex items-center justify-center p-8">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0A0A0A]/50 to-[#0A0A0A] z-10 pointer-events-none" />
              
              <div className="grid grid-cols-4 gap-4 opacity-80 scale-110">
                {/* Row 1 */}
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/5 shadow-inner" />
                <div className="w-14 h-14 rounded-2xl bg-[#111] border border-white/10 shadow-lg flex items-center justify-center">
                  <Figma className="w-6 h-6 text-pink-400" />
                </div>
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/5 shadow-inner" />
                <div className="w-14 h-14 rounded-2xl bg-[#111] border border-white/10 shadow-lg flex items-center justify-center">
                  <Slack className="w-6 h-6 text-blue-400" />
                </div>
                
                {/* Row 2 */}
                <div className="w-14 h-14 rounded-2xl bg-[#111] border border-white/10 shadow-lg flex items-center justify-center">
                  <Twitter className="w-6 h-6 text-sky-400" />
                </div>
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/5 shadow-inner" />
                <div className="w-14 h-14 rounded-2xl bg-[#111] border border-white/10 shadow-lg flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-purple-400" />
                </div>
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/5 shadow-inner" />
                
                {/* Row 3 */}
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/5 shadow-inner" />
                <div className="w-14 h-14 rounded-2xl bg-[#111] border border-white/10 shadow-lg flex items-center justify-center">
                  <Youtube className="w-6 h-6 text-red-500" />
                </div>
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/5 shadow-inner" />
                <div className="w-14 h-14 rounded-2xl bg-[#111] border border-white/10 shadow-lg flex items-center justify-center">
                  <Instagram className="w-6 h-6 text-pink-500" />
                </div>
                
                {/* Row 4 (partially hidden) */}
                <div className="w-14 h-14 rounded-2xl bg-[#111] border border-white/10 shadow-lg flex items-center justify-center">
                  <Github className="w-6 h-6 text-white" />
                </div>
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/5 shadow-inner" />
                <div className="w-14 h-14 rounded-2xl bg-[#111] border border-white/10 shadow-lg flex items-center justify-center">
                  <Trello className="w-6 h-6 text-blue-500" />
                </div>
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/5 shadow-inner" />
              </div>
            </div>

            {/* Text Area */}
            <div className="p-10 pt-0 mt-auto relative z-20">
              <div className="text-[10px] font-bold text-purple-400 uppercase tracking-wider mb-4">
                Embed
              </div>
              <h3 className="text-2xl md:text-3xl font-display font-medium text-white mb-4 leading-tight">
                A window into your work.
              </h3>
              <p className="text-white/50 text-sm leading-relaxed">
                Simply paste a link to any of the hundreds of tools you use and CreateEasy will seamlessly package your outputs.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
