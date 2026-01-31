import { motion } from "framer-motion";
import { Download, ChevronDown } from "lucide-react";
import LightRays from "../components/LightRays";
import SplitText from "../components/SplitText";
import DecryptedText from "../components/DecryptedText";
import { StatefulButton } from "../components/ui/StatefulButton"; 

export default function Hero() {
  const transition = { duration: 1.2, ease: [0.25, 0.1, 0.25, 1] };

  const handleViewWork = async () => {
    await new Promise((resolve) => setTimeout(resolve, 2000));
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-[#050505]">
      {/* Background Layer - Unchanged path */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <LightRays 
          raysOrigin="top-center" 
          raysColor="#ffffff" 
          raysSpeed={0.5} 
          lightSpread={0.8} 
          rayLength={3} 
          followMouse={true} 
          mouseInfluence={0.05} 
          className="opacity-40" 
        />
      </div>

      <div className="relative z-10 flex flex-col items-center px-6 w-full max-w-7xl">
        {/* Responsive Badge */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ ...transition, delay: 0.2 }} 
          className="mb-4 md:mb-10 px-4 md:px-5 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl text-[9px] md:text-[10px] font-bold text-purple-400 uppercase tracking-[0.3em]"
        >
          Available for Work
        </motion.div>

        {/* Fluid Typography - Scales from mobile to desktop */}
        <div className="flex flex-col items-center leading-none mb-2 md:mb-4 w-full">
          <SplitText 
            text="HARSHAD" 
            className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter text-white text-center" 
            delay={40} 
            animationTime={1.5} 
            tag="h1" 
          />
        </div>

        {/* Responsive Sub-header */}
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          transition={{ ...transition, delay: 1 }} 
          className="mt-4 md:mt-8 text-sm md:text-xl text-neutral-400 font-light max-w-2xl text-center leading-relaxed px-2 md:px-4"
        >
          <DecryptedText 
            text="Building scalable MERN architectures and high-performance web applications." 
            animateOn="view" 
            revealDirection="center" 
            speed={40} 
            sequential={true} 
            className="text-white font-medium" 
            encryptedClassName="text-purple-500/50" 
          />
        </motion.div>

        {/* Responsive CTA Buttons - Stack on small mobile, row on tablet+ */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ ...transition, delay: 1.4 }} 
          className="mt-8 md:mt-12 flex flex-col sm:flex-row gap-4 md:gap-6 items-center w-full justify-center"
        >
          <div className="w-full sm:w-auto flex justify-center">
            <StatefulButton onClick={handleViewWork}>
              View My Work
            </StatefulButton>
          </div>
          
          <motion.a 
            href="/Harshad-M-T-RESUME.pdf" 
            target="_blank" 
            rel="noopener noreferrer" 
            whileHover={{ opacity: 0.7 }}
            className="flex items-center gap-3 text-[10px] md:text-xs font-bold uppercase tracking-widest text-white border-b border-white/20 pb-1 transition-all"
          >
            <Download size={14} className="md:size-4" />
            <span>Download CV</span>
          </motion.a>
        </motion.div>
      </div>

      {/* Responsive Scroll Hint */}
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        transition={{ delay: 2.2, duration: 1 }} 
        className="absolute bottom-6 md:bottom-8 flex flex-col items-center gap-1 md:gap-2 pointer-events-none opacity-40"
      >
        <span className="text-[8px] md:text-[9px] uppercase tracking-[0.4em] text-neutral-500">Scroll</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
          <ChevronDown size={16} className="md:size-[18px] text-neutral-600" />
        </motion.div>
      </motion.div>
    </section>
  );
}