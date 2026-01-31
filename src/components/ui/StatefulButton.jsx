"use client";
import React from "react";
import { motion, useAnimate } from "framer-motion";
import { MousePointer2 } from "lucide-react";
import { cn } from "../../utils/cn"; 

export const StatefulButton = ({ className, children, onClick, ...props }) => {
  const [scope, animate] = useAnimate();

  const animateLoading = async () => {
    // Reduced loader size to 16px to match smaller button height
    await animate(".loader", { width: "16px", scale: 1, display: "block" }, { duration: 0.2 });
  };

  const animateSuccess = async () => {
    await animate(".loader", { width: "0px", scale: 0, display: "none" }, { duration: 0.2 });
    await animate(".check", { width: "16px", scale: 1, display: "block" }, { duration: 0.2 });
    await animate(".check", { width: "0px", scale: 0, display: "none" }, { delay: 2, duration: 0.2 });
  };

  const handleClick = async (event) => {
    await animateLoading();
    if (onClick) {
      await onClick(event); 
    }
    await animateSuccess();
  };

  return (
    <motion.button
      ref={scope}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={cn(
        // REDUCED PADDING: From px-10 py-4 to px-6 py-2 (responsive)
        // REDUCED FONT: To text-sm for a cleaner look
        "group relative px-6 py-2.5 md:px-8 md:py-3 bg-white text-black text-sm md:text-base font-bold rounded-full overflow-hidden transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)]",
        className
      )}
      onClick={handleClick}
      {...props}
    >
      <motion.div layout className="flex items-center justify-center gap-2">
        <Loader />
        <CheckIcon />
        <motion.span layout className="relative z-10 flex items-center gap-2">
          {children} 
          {/* REDUCED ICON: Size 16 is better for compact buttons */}
          <MousePointer2 size={16} className="group-hover:translate-x-1 transition-transform" />
        </motion.span>
      </motion.div>
    </motion.button>
  );
};

const Loader = () => (
  <motion.svg
    animate={{ rotate: 360 }}
    initial={{ scale: 0, width: 0, display: "none" }}
    transition={{ duration: 0.5, repeat: Infinity, ease: "linear" }}
    className="loader text-black"
    width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"
  >
    <path d="M12 3a9 9 0 1 0 9 9" />
  </motion.svg>
);

const CheckIcon = () => (
  <motion.svg
    initial={{ scale: 0, width: 0, display: "none" }}
    className="check text-green-600"
    width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"
  >
    <path d="M20 6L9 17l-5-5" />
  </motion.svg>
);