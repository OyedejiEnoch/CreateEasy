'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function TextRevealSection() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.from('.text-reveal-content', {
      y: 40,
      opacity: 0,
      duration: 1.2,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 75%',
      }
    });
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="py-32 md:py-48 bg-black flex items-center justify-center px-6 border-t border-white/5">
      <div className="text-reveal-content max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-display font-medium leading-[1.2] tracking-tight">
          <span className="text-white">
            In CreateEasy, everything is built with intelligent Blocks that come with pixel-perfect design,
          </span>
          <span className="text-[#444444]">
            {' '}interactivity, and motion out of the box. Instead of designing from scratch, simply describe your vision, choose from our library of blocks, and see the magic unfold.
          </span>
        </h2>
      </div>
    </section>
  );
}
