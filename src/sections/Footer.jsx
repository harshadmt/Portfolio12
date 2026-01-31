import { motion } from "framer-motion";
import { 
  Github, 
  Linkedin, 
  ArrowUp, 
  Twitter, 
  Instagram, 
  Globe, 
  Mail 
} from "lucide-react";

/**
 * Footer Component
 * Optimized for responsiveness and high-performance dark-themed UI.
 * Base information derived from professional profile[cite: 1, 8, 10].
 */
export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const socialLinks = [
    { name: "Github", icon: <Github size={18} />, href: "https://github.com/harshadmt" }, // [cite: 7]
    { name: "LinkedIn", icon: <Linkedin size={18} />, href: "https://www.linkedin.com/in/harshad-mt/" }, // [cite: 3]
    { name: "Twitter", icon: <Twitter size={18} />, href: "#" }, 
    { name: "Instagram", icon: <Instagram size={18} />, href: "#" },
  ];

  return (
    <footer className="relative pt-20 pb-10 px-6 bg-[#050505] overflow-hidden">
      {/* Aesthetic Top Divider with subtle gradient */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          
          {/* Brand Column: Highlighting MERN Expertise  */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-3xl font-black tracking-tighter text-white uppercase">
              Harshad <span className="text-neutral-800">MT</span> 
            </h2>
            <p className="text-neutral-500 text-sm max-w-sm leading-relaxed">
              Fullstack MERN Developer specializing in scalable architectures and 
              high-performance web applications. // 
            </p>
            <div className="flex items-center gap-3 text-purple-500 text-xs font-bold uppercase tracking-widest">
              <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
              Available for new projects
            </div>
          </div>

          {/* Connect Column: Dynamic mapping of social platforms */}
          <div className="space-y-6">
            <h3 className="text-white text-xs font-bold uppercase tracking-[0.2em]">Connect</h3>
            <div className="grid grid-cols-2 gap-4">
              {socialLinks.map((social) => (
                <a 
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-neutral-500 hover:text-white transition-colors text-sm"
                >
                  {social.icon}
                  <span className="hidden sm:inline">{social.name}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Contact Column: Direct contact info  */}
          <div className="space-y-6">
            <h3 className="text-white text-xs font-bold uppercase tracking-[0.2em]">Contact</h3>
            <a 
              href="mailto:harshadmuhammad168@gmail.com" 
              className="group flex items-center gap-3 text-neutral-500 hover:text-white transition-colors"
            >
              <Mail size={18} className="text-purple-500" />
              <span className="text-sm truncate">harshadmuhammad168@gmail.com</span> 
            </a>
            <div className="flex items-center gap-3 text-neutral-500">
              <Globe size={18} className="text-purple-500" />
              <span className="text-sm">Calicut, Kerala</span> 
            </div>
          </div>
        </div>

        {/* Bottom Bar with smooth scroll to top */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5 gap-6">
          <p className="text-[10px] text-neutral-700 uppercase tracking-[0.4em] font-medium text-center md:text-left">
            © 2026 Crafted by Harshad MT • All Rights Reserved
          </p>
          
          <div className="flex items-center gap-6">
            <button 
              onClick={scrollToTop}
              className="group flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-neutral-500 hover:text-purple-500 transition-colors"
            >
              Back to Top
              <div className="p-2 rounded-lg bg-white/5 border border-white/10 group-hover:border-purple-500/50 transition-all">
                <ArrowUp size={14} />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Subtle Background Lighting for depth */}
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-purple-600/5 blur-[120px] rounded-full pointer-events-none" />
    </footer>
  );
}