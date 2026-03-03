'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowRight } from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function CtaSection() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.from('.cta-element', {
      y: 40,
      opacity: 0,
      duration: 1,
      stagger: 0.15,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 80%',
      }
    });

    gsap.to('.cta-glow', {
      scale: 1.1,
      opacity: 0.6,
      duration: 3,
      yoyo: true,
      repeat: -1,
      ease: 'sine.inOut'
    });
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="py-32 md:py-48 relative overflow-hidden border-t border-white/5 bg-black">
      {/* Background glow */}
      <div className="cta-glow absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10 text-center">
        <h2 className="cta-element text-5xl md:text-7xl font-display font-bold tracking-tight text-white mb-6">
          Ready to create?
        </h2>
        <p className="cta-element text-xl text-white/50 max-w-2xl mx-auto mb-10">
          Join thousands of creators and social media managers who are already building their audience faster with CreateEasy.
        </p>
        <div className="cta-element">
          <button className="inline-flex items-center gap-2 px-8 py-4 text-base font-medium text-black bg-white rounded-full hover:bg-white/90 transition-colors hover:scale-105 active:scale-95 duration-200">
            Start Creating Free <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
