'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { ProductMockup } from './product-mockup';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function Hero() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline();
    
    tl.from('.hero-element', {
      y: 30,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power3.out',
      delay: 0.2
    });

    tl.from('.hero-mockup', {
      y: 50,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
    }, "-=0.4");

    // Subtle parallax on scroll
    gsap.to('.hero-mockup', {
      y: 50,
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    });
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-600/20 rounded-full blur-[120px] opacity-50 pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto mb-16">
          <div className="hero-element inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-purple-300 mb-8">
            <Sparkles className="w-4 h-4" />
            <span>Introducing CreateEasy AI</span>
            <ArrowRight className="w-4 h-4 ml-1" />
          </div>
          
          <h1 className="hero-element text-5xl md:text-7xl font-display font-bold tracking-tight leading-[1.1] mb-6">
            Impactful content.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">Made effortlessly.</span>
          </h1>
          
          <p className="hero-element text-lg md:text-xl text-white/60 max-w-2xl mb-10">
            CreateEasy is the modern workspace for creators. Generate, design, and publish stunning social media content without the design guesswork.
          </p>
          
          <div className="hero-element flex items-center gap-4">
            <button className="px-8 py-4 text-base font-medium text-black bg-white rounded-full hover:bg-white/90 transition-colors">
              Start Creating Free
            </button>
          </div>
        </div>

        <div className="hero-mockup">
          <ProductMockup />
        </div>
      </div>
    </section>
  );
}
