import GooeyNav from './GooeyNav';
import { Home, Cpu, Layers, Briefcase, Mail } from 'lucide-react';

export default function Navbar() {
  const navItems = [
    { 
      label: (
        <div className="flex items-center gap-2">
          <Home size={16} className="md:hidden" />
          <span className="hidden md:block">Home</span>
        </div>
      ), 
      href: "#home" 
    },
    { 
      label: (
        <div className="flex items-center gap-2">
          <Cpu size={16} className="md:hidden" />
          <span className="hidden md:block">Skills</span>
        </div>
      ), 
      href: "#skills" 
    },
    { 
      label: (
        <div className="flex items-center gap-2">
          <Layers size={16} className="md:hidden" />
          <span className="hidden md:block">Projects</span>
        </div>
      ), 
      href: "#projects" 
    },
    { 
      label: (
        <div className="flex items-center gap-2">
          <Briefcase size={16} className="md:hidden" />
          <span className="hidden md:block">Experience</span>
        </div>
      ), 
      href: "#experience" 
    },
    { 
      label: (
        <div className="flex items-center gap-2">
          <Mail size={16} className="md:hidden" />
          <span className="hidden md:block">Contact</span>
        </div>
      ), 
      href: "#contact" 
    },
  ];

  return (
    <div className="fixed top-4 md:top-6 left-0 right-0 z-50 flex justify-center pointer-events-none px-4">
      <div className="pointer-events-auto max-w-full overflow-x-auto no-scrollbar rounded-full bg-black/20 backdrop-blur-md border border-white/5">
        <GooeyNav 
          items={navItems} 
          particleCount={8} // Reduced for mobile performance
          colors={[1, 2, 3]} 
        />
      </div>
    </div>
  );
}