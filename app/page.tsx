import { Navbar } from '@/components/navbar';
import { Hero } from '@/components/hero';
import { BlocksSection } from '@/components/blocks-section';
import { TextRevealSection } from '@/components/text-reveal-section';
import { Features } from '@/components/features';
import { BentoFeatures } from '@/components/bento-features';
import { WorkflowSection } from '@/components/workflow-section';
import { ResponsiveSection } from '@/components/responsive-section';
import { TemplatesSection } from '@/components/templates-section';
import { CtaSection } from '@/components/cta-section';
import { Footer } from '@/components/footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      <Navbar />
      <Hero />
      <BlocksSection />
      <TextRevealSection />
      <Features />
      <BentoFeatures />
      <WorkflowSection />
      <ResponsiveSection />
      <TemplatesSection />
      <CtaSection />
      <Footer />
    </main>
  );
}
