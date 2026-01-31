import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Preloader({ isLoading }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (count < 100) {
      const timer = setTimeout(() => setCount(count + 1), 20); // Steady 2s count
      return () => clearTimeout(timer);
    }
  }, [count]);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: "circIn" } }}
          className="fixed inset-0 z-[100] bg-[#050505] flex flex-col items-center justify-center overflow-hidden"
        >
          <div className="relative flex flex-col items-center">
            {/* The Minimal Logo Reveal */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8"
            >
              <h1 className="text-xl md:text-2xl font-bold tracking-[0.8em] text-white/90 uppercase pl-[0.8em]">
                WELCOME <span className="text-purple-500"></span> 
              </h1>
            </motion.div>

            {/* The Minimal Line */}
            <div className="relative w-48 md:w-64 h-[2px] bg-white/5 overflow-hidden">
              <motion.div 
                className="absolute inset-0 bg-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.5)]"
                initial={{ left: "-100%" }}
                animate={{ left: `${count - 100}%` }}
                transition={{ duration: 0.1, ease: "linear" }}
              />
            </div>

            {/* Percentage Indicator */}
            <motion.div 
              className="mt-6 font-mono text-[10px] text-neutral-600 tracking-widest"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {count}% //
            </motion.div>
          </div>

          {/* Background Grain/Noise for Texture */}
          <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}