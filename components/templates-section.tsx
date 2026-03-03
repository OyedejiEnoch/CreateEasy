'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Sparkles, CheckCircle2, MessageSquare, LayoutTemplate } from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function TemplatesSection() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.from('.template-header', {
      y: 30,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 80%',
      }
    });

    gsap.from('.template-visual', {
      y: 50,
      opacity: 0,
      scale: 0.95,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 75%',
      }
    });

    gsap.from('.template-feature', {
      y: 40,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 85%',
      }
    });

    gsap.from('.template-pill', {
      y: 20,
      opacity: 0,
      duration: 0.5,
      stagger: 0.05,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 90%',
      }
    });
  }, { scope: containerRef });

  const templateCategories = [
    "Instagram Carousels", "TikTok Scripts", "LinkedIn Posts", "YouTube Thumbnails", 
    "Email Newsletters", "Twitter Threads", "Blog Outlines"
  ];

  const features = [
    {
      icon: <CheckCircle2 className="w-6 h-6 text-purple-400" />,
      title: "Verified by experts",
      description: "Templates created by leading social media managers to help you deliver content that actually converts."
    },
    {
      icon: <MessageSquare className="w-6 h-6 text-purple-400" />,
      title: "Contextual guidance",
      description: "Best practice guidance is baked into the template - telling you exactly what type of hook or CTA to use."
    },
    {
      icon: <LayoutTemplate className="w-6 h-6 text-purple-400" />,
      title: "Templates for everything",
      description: "Whether it's a viral thread or a product launch, start closer to the finish line with a proven template."
    }
  ];

  return (
    <section ref={containerRef} className="py-24 md:py-32 bg-black relative border-t border-white/5 overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="template-header text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <div className="inline-flex items-center gap-2 text-purple-400 font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            <span className="tracking-wide uppercase text-sm">Templates</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tight leading-[1.1] text-white">
            Start closer to the finish line with templates made by industry experts
          </h2>
        </div>

        {/* Template Visual Showcase (New Addition) */}
        <div className="template-visual relative w-full max-w-5xl mx-auto mb-20 h-[300px] md:h-[400px]">
          {/* Center Main Template */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[280px] md:w-[360px] h-[280px] md:h-[360px] bg-[#111] border border-white/10 rounded-2xl shadow-2xl z-30 overflow-hidden group cursor-pointer transition-transform hover:-translate-y-4">
            <div className="h-full w-full relative">
              <img src="https://picsum.photos/seed/temp1/400/500" className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity" alt="Template 1" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="px-2 py-1 bg-purple-500/20 text-purple-300 text-[10px] font-bold rounded w-fit mb-3 uppercase tracking-wider">Viral Hook</div>
                <h4 className="text-xl font-medium text-white mb-1">The "Unpopular Opinion" Thread</h4>
                <p className="text-xs text-white/50">Used by top creators to drive 10x engagement.</p>
              </div>
            </div>
          </div>

          {/* Left Template (Tilted) */}
          <div className="absolute top-10 left-[10%] md:left-[20%] -translate-x-1/2 w-[240px] md:w-[300px] h-[240px] md:h-[300px] bg-[#0A0A0A] border border-white/10 rounded-2xl shadow-xl z-20 overflow-hidden -rotate-6 opacity-60 blur-[1px] group cursor-pointer transition-all hover:opacity-100 hover:blur-none hover:-rotate-3 hover:z-40">
            <div className="h-full w-full relative">
              <img src="https://picsum.photos/seed/temp2/400/500" className="w-full h-full object-cover opacity-50" alt="Template 2" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <div className="px-2 py-1 bg-blue-500/20 text-blue-300 text-[10px] font-bold rounded w-fit mb-2 uppercase tracking-wider">Carousel</div>
                <h4 className="text-lg font-medium text-white">Step-by-Step Guide</h4>
              </div>
            </div>
          </div>

          {/* Right Template (Tilted) */}
          <div className="absolute top-10 right-[10%] md:right-[20%] translate-x-1/2 w-[240px] md:w-[300px] h-[240px] md:h-[300px] bg-[#0A0A0A] border border-white/10 rounded-2xl shadow-xl z-20 overflow-hidden rotate-6 opacity-60 blur-[1px] group cursor-pointer transition-all hover:opacity-100 hover:blur-none hover:rotate-3 hover:z-40">
            <div className="h-full w-full relative">
              <img src="https://picsum.photos/seed/temp3/400/500" className="w-full h-full object-cover opacity-50" alt="Template 3" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <div className="px-2 py-1 bg-emerald-500/20 text-emerald-300 text-[10px] font-bold rounded w-fit mb-2 uppercase tracking-wider">Newsletter</div>
                <h4 className="text-lg font-medium text-white">Weekly Roundup</h4>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-16">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="template-feature bg-[#0A0A0A] border border-white/10 rounded-3xl p-8 text-center flex flex-col items-center hover:bg-white/5 transition-colors"
            >
              <div className="w-16 h-16 rounded-full bg-gradient-to-b from-[#222] to-[#111] border border-white/5 shadow-inner flex items-center justify-center mb-6 relative">
                <div className="absolute inset-0 rounded-full bg-purple-500/10 blur-md" />
                <div className="relative z-10">{feature.icon}</div>
              </div>
              <h3 className="text-xl font-medium text-white mb-3">{feature.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Template Pills */}
        <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
          {templateCategories.map((category, index) => (
            <div 
              key={index}
              className="template-pill flex items-center gap-2 px-4 py-2 rounded-full bg-[#111] border border-white/10 text-sm text-white/70 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all cursor-pointer"
            >
              <Sparkles className="w-3 h-3 text-purple-500" />
              {category}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
