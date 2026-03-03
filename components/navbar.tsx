import Link from 'next/link';
import { Sparkles } from 'lucide-react';

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-black/50 backdrop-blur-md border-b border-white/5">
      <div className="flex items-center gap-2">
        <Sparkles className="w-5 h-5 text-white" />
        <span className="text-lg font-display font-bold tracking-tight">CreateEasy</span>
      </div>
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
        <Link href="#product" className="text-white hover:text-white transition-colors">Product</Link>
        <Link href="#features" className="hover:text-white transition-colors">Features</Link>
        <Link href="#pricing" className="hover:text-white transition-colors">Pricing</Link>
      </div>
      <div>
        <button className="px-4 py-2 text-sm font-medium text-black bg-white rounded-full hover:bg-white/90 transition-colors">
          Join Beta
        </button>
      </div>
    </nav>
  );
}
