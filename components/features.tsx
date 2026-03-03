'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Sparkles, Zap, Layout, Users } from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function Features() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.from('.feature-header', {
      y: 30,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 80%',
      }
    });

    gsap.from('.feature-card', {
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 75%',
      }
    });
  }, { scope: containerRef });

  const features = [
    {
      icon: <Sparkles className="w-6 h-6 text-purple-400" />,
      title: 'AI-Powered Generation',
      description: 'Generate entire social media campaigns from a single prompt. No more staring at a blank page.'
    },
    {
      icon: <Layout className="w-6 h-6 text-blue-400" />,
      title: 'Beautiful Templates',
      description: 'Start with professionally designed templates that are proven to convert and engage your audience.'
    },
    {
      icon: <Users className="w-6 h-6 text-pink-400" />,
      title: 'Real-time Collaboration',
      description: 'Work together with your team in real-time. Leave comments, assign tasks, and approve content.'
    },
    {
      icon: <Zap className="w-6 h-6 text-yellow-400" />,
      title: 'One-Click Publishing',
      description: 'Publish directly to all your favorite social media platforms with a single click.'
    }
  ];

  return (
    <section ref={containerRef} id="features" className="py-24 bg-black relative border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="feature-header text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Everything you need to create faster.</h2>
          <p className="text-white/60 text-lg">Powerful features designed to help you create, collaborate, and publish content without the friction.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, i) => (
            <div key={i} className="feature-card p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-white/50 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
