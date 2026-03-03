'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Sparkles, Command, Type, Image as ImageIcon, Layout, MousePointer2, Share2, Calendar, Check, Instagram, Twitter, Linkedin, Bold, Italic, Link as LinkIcon } from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const workflows = [
  {
    id: '01',
    title: 'A powerful assistant just a click away',
    description: 'Insert blocks, perform powerful actions and leverage the limitless power of AI - all without leaving your keyboard.',
    mockup: (
      <div className="bg-[#111] rounded-xl border border-white/10 p-4 shadow-2xl w-full max-w-[280px] mx-auto mt-8">
        <div className="flex items-center gap-2 text-white/40 border-b border-white/10 pb-3 mb-3 text-xs">
          <span className="text-purple-400 font-medium">/</span> Type a command or search
        </div>
        <div className="space-y-1">
          <div className="flex items-center gap-3 bg-white/10 p-2 rounded-lg text-white text-xs cursor-pointer">
            <div className="bg-white/10 p-1 rounded"><Type className="w-3 h-3" /></div> Heading
          </div>
          <div className="flex items-center gap-3 hover:bg-white/5 p-2 rounded-lg text-white/60 text-xs cursor-pointer transition-colors">
            <div className="bg-white/5 p-1 rounded"><Type className="w-3 h-3" /></div> Subheading
          </div>
          <div className="flex items-center gap-3 hover:bg-white/5 p-2 rounded-lg text-white/60 text-xs cursor-pointer transition-colors">
            <div className="bg-white/5 p-1 rounded"><ImageIcon className="w-3 h-3" /></div> Image
          </div>
          <div className="flex items-center gap-3 hover:bg-white/5 p-2 rounded-lg text-white/60 text-xs cursor-pointer transition-colors">
            <div className="bg-white/5 p-1 rounded"><Layout className="w-3 h-3" /></div> Media Card
          </div>
        </div>
      </div>
    )
  },
  {
    id: '02',
    title: 'Intelligent block assembly',
    description: 'CreateEasy automatically selects the best layouts, typography, and color schemes based on your brand guidelines.',
    mockup: (
      <div className="w-full h-full flex items-center justify-center p-6">
        <div className="grid grid-cols-2 gap-3 w-full max-w-[280px]">
          <div className="bg-purple-500/20 border border-purple-500/30 rounded-xl p-3 flex flex-col gap-2 h-24 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent" />
            <div className="h-3 w-1/2 bg-purple-400/40 rounded-sm relative z-10" />
            <div className="h-1.5 w-full bg-purple-400/20 rounded-sm relative z-10" />
            <div className="h-1.5 w-3/4 bg-purple-400/20 rounded-sm relative z-10" />
          </div>
          <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-3 flex flex-col gap-2 h-24">
            <div className="h-full w-full bg-blue-400/20 rounded-md flex items-center justify-center">
              <ImageIcon className="w-6 h-6 text-blue-400/50" />
            </div>
          </div>
          <div className="col-span-2 bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-3 flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-emerald-400/20" />
              <div className="space-y-1">
                <div className="h-2 w-16 bg-emerald-400/30 rounded-sm" />
                <div className="h-1.5 w-10 bg-emerald-400/20 rounded-sm" />
              </div>
            </div>
            <div className="h-6 w-16 bg-emerald-400/20 rounded-md" />
          </div>
        </div>
      </div>
    )
  },
  {
    id: '03',
    title: 'Tweak with precision',
    description: 'Use our intuitive editor to swap images, rewrite copy, or adjust the layout in seconds. Total control, zero friction.',
    mockup: (
      <div className="w-full h-full flex items-center justify-center relative p-6">
        <div className="text-xl font-display text-white/90 text-center leading-relaxed">
          The future of content is <span className="text-purple-400 bg-purple-400/10 px-1.5 py-0.5 rounded border border-purple-400/20 relative">automated<div className="absolute -right-1 -bottom-1 w-2 h-2 bg-purple-400 rounded-full" /><div className="absolute -left-1 -top-1 w-2 h-2 bg-purple-400 rounded-full" /></span>
        </div>
        
        {/* Floating Toolbar */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 bg-[#1A1A1A] border border-white/10 rounded-lg shadow-2xl flex items-center gap-1 p-1.5 z-20">
          <button className="p-1.5 hover:bg-white/10 rounded text-white/70 hover:text-white transition-colors"><Bold className="w-3.5 h-3.5" /></button>
          <button className="p-1.5 hover:bg-white/10 rounded text-white/70 hover:text-white transition-colors"><Italic className="w-3.5 h-3.5" /></button>
          <button className="p-1.5 hover:bg-white/10 rounded text-white/70 hover:text-white transition-colors"><LinkIcon className="w-3.5 h-3.5" /></button>
          <div className="w-[1px] h-4 bg-white/10 mx-1" />
          <button className="p-1.5 hover:bg-white/10 rounded text-purple-400 transition-colors flex items-center gap-1 text-[10px] font-medium">
            <Sparkles className="w-3 h-3" /> Rewrite
          </button>
        </div>
        
        <MousePointer2 className="absolute top-[35%] left-[55%] w-5 h-5 text-white fill-black drop-shadow-md z-30" />
      </div>
    )
  },
  {
    id: '04',
    title: 'Publish everywhere',
    description: 'One click adapts your content for all platforms. Schedule for later or publish instantly to your audience.',
    mockup: (
      <div className="w-full h-full flex items-center justify-center p-6">
        <div className="w-full max-w-[260px] flex flex-col gap-3">
          <div className="flex items-center justify-between p-3 bg-[#111] rounded-xl border border-white/10">
            <div className="flex items-center gap-3">
              <Instagram className="w-4 h-4 text-pink-500"/> 
              <span className="text-sm text-white/80">Instagram</span>
            </div>
            <div className="w-8 h-4 bg-purple-500 rounded-full relative"><div className="absolute right-0.5 top-0.5 w-3 h-3 bg-white rounded-full shadow-sm" /></div>
          </div>
          
          <div className="flex items-center justify-between p-3 bg-[#111] rounded-xl border border-white/10">
            <div className="flex items-center gap-3">
              <Linkedin className="w-4 h-4 text-blue-500"/> 
              <span className="text-sm text-white/80">LinkedIn</span>
            </div>
            <div className="w-8 h-4 bg-purple-500 rounded-full relative"><div className="absolute right-0.5 top-0.5 w-3 h-3 bg-white rounded-full shadow-sm" /></div>
          </div>
          
          <div className="flex items-center justify-between p-3 bg-[#111] rounded-xl border border-white/5 opacity-50">
            <div className="flex items-center gap-3">
              <Twitter className="w-4 h-4 text-sky-500"/> 
              <span className="text-sm text-white/80">Twitter</span>
            </div>
            <div className="w-8 h-4 bg-white/10 rounded-full relative"><div className="absolute left-0.5 top-0.5 w-3 h-3 bg-white/50 rounded-full shadow-sm" /></div>
          </div>

          <button className="mt-4 w-full py-3 bg-white text-black rounded-xl font-medium text-sm flex items-center justify-center gap-2 hover:bg-white/90 transition-colors">
            <Calendar className="w-4 h-4" /> Schedule for Tomorrow
          </button>
        </div>
      </div>
    )
  }
];

export function WorkflowSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const cards = gsap.utils.toArray('.workflow-card') as HTMLElement[];
    
    // Create a timeline that is scrubbed by the scroll position
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 1,
      }
    });

    // Animate cards sliding up
    cards.forEach((card: any, i) => {
      if (i === 0) return; // Skip the first card as it's already visible
      
      tl.fromTo(card, 
        { yPercent: 100, scale: 0.9, opacity: 0 },
        { yPercent: 0, scale: 1, opacity: 1, duration: 1, ease: "power2.out" }
      );
      
      // Fade and scale down the previous card slightly to create depth
      tl.to(cards[i - 1], {
        scale: 0.95,
        opacity: 0.4,
        yPercent: -5,
        duration: 1
      }, "<");
    });

    // Progress bar animation
    gsap.fromTo('.progress-fill', 
      { scaleY: 0 },
      { 
        scaleY: 1, 
        ease: "none", 
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: true
        }
      }
    );

  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="relative h-[400vh] bg-black border-t border-white/5">
      <div className="sticky top-0 h-screen flex items-center overflow-hidden">
        
        {/* Background Glow */}
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-purple-900/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Side: Static Text */}
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 text-purple-400 font-medium mb-6">
                <Sparkles className="w-4 h-4" />
                <span className="tracking-wide uppercase text-sm">Workflow</span>
              </div>
              <h2 className="text-5xl md:text-7xl font-display font-bold tracking-tight leading-[1.1] text-white mb-6">
                Create at<br />the speed<br />of thought.
              </h2>
              <p className="text-white/50 text-lg max-w-md leading-relaxed">
                Focus on getting your thoughts out and crafting the best message while CreateEasy does the heavy lifting for you.
              </p>
            </div>

            {/* Right Side: Animated Cards */}
            <div className="lg:col-span-6 relative h-[500px] md:h-[600px] w-full max-w-lg mx-auto lg:mx-0 perspective-1000">
              <div ref={cardsRef} className="relative w-full h-full rounded-[32px] overflow-hidden">
                
                {workflows.map((workflow, index) => (
                  <div 
                    key={workflow.id}
                    className="workflow-card absolute inset-0 bg-[#0A0A0A] border border-white/10 rounded-[32px] flex flex-col overflow-hidden shadow-2xl"
                    style={{ zIndex: index + 10 }}
                  >
                    {/* Top half: Mockup */}
                    <div className="flex-1 relative bg-gradient-to-b from-white/5 to-transparent border-b border-white/5 overflow-hidden">
                      {workflow.mockup}
                    </div>
                    
                    {/* Bottom half: Text */}
                    <div className="h-[200px] p-8 md:p-10 flex flex-col justify-center bg-[#0A0A0A]">
                      <h3 className="text-2xl font-display font-medium text-white mb-3">
                        {workflow.title}
                      </h3>
                      <p className="text-white/50 text-sm leading-relaxed">
                        {workflow.description}
                      </p>
                    </div>
                  </div>
                ))}

              </div>
            </div>

            {/* Far Right: Progress Indicator */}
            <div className="hidden lg:flex lg:col-span-1 justify-end h-[400px] relative">
              <div className="flex flex-col items-center justify-between h-full text-[10px] font-medium text-white/30">
                <span>01</span>
                
                <div className="relative w-[2px] flex-1 my-4 bg-white/10 rounded-full overflow-hidden">
                  <div className="progress-fill absolute top-0 left-0 w-full h-full bg-purple-500 origin-top rounded-full" />
                </div>
                
                <span>04</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
