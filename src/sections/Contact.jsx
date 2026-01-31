import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Github, Linkedin, MapPin } from "lucide-react";
import { StatefulButton } from "../components/ui/StatefulButton";
import emailjs from "@emailjs/browser"; //

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSend = async () => {
    try {
      // Direct integration with your EmailJS credentials
      await emailjs.send(
        "service_639hy0q",   // Your Service ID
        "template_m0p5r9j",  // Your Template ID
        {
          from_name: formData.name,
          reply_to: formData.email,
          message: formData.message,
        },
        "dHKNJS6IvlL8n-FLu"    // IMPORTANT: Replace this with your Public Key from EmailJS Account tab
      );
      
      setFormData({ name: "", email: "", message: "" });
      alert("Success! Your message has been sent to Harshad.");
    } catch (error) {
      console.error("EmailJS Error:", error);
      alert("Failed to send message. Please check your Public Key.");
    }
  };

  return (
    <section className="py-20 md:py-32 px-4 sm:px-6 max-w-7xl mx-auto bg-[#050505]">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
        
        {/* Left Side: Contact Info - Responsive stacking */}
        <div className="space-y-8 md:space-y-12 text-left">
          <div>
            <h2 className="text-5xl sm:text-6xl md:text-8xl font-black tracking-tighter text-white uppercase leading-none">
              Get in <br />
              <span className="text-neutral-800">Touch</span>
            </h2>
            <p className="mt-6 text-neutral-400 text-base md:text-lg max-w-md font-light leading-relaxed">
              I'm currently looking for new opportunities as a MERN Stack Developer. My inbox is always open.
            </p>
          </div>

          <div className="space-y-6">
            <a href="mailto:harshadmuhammad168@gmail.com" className="flex items-center gap-4 group">
              <div className="p-3 md:p-4 rounded-2xl bg-white/5 border border-white/10 group-hover:border-purple-500/50 transition-colors">
                <Mail className="text-purple-500" size={24} />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-mono text-neutral-600 uppercase tracking-widest leading-none mb-1">Email Me</p>
                <p className="text-sm md:text-lg text-white font-medium truncate">harshadmuhammad168@gmail.com</p>
              </div>
            </a>

            <div className="flex items-center gap-4">
              <div className="p-3 md:p-4 rounded-2xl bg-white/5 border border-white/10">
                <MapPin className="text-purple-500" size={24} />
              </div>
              <div>
                <p className="text-[10px] font-mono text-neutral-600 uppercase tracking-widest leading-none mb-1">Location</p>
                <p className="text-sm md:text-lg text-white font-medium">Calicut, Kerala</p>
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <a href="https://github.com/harshadmt" target="_blank" rel="noreferrer" className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white hover:text-black transition-all">
              <Github size={20} />
            </a>
            <a href="https://www.linkedin.com/in/harshad-mt/" target="_blank" rel="noreferrer" className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white hover:text-black transition-all">
              <Linkedin size={20} />
            </a>
          </div>
        </div>

        {/* Right Side: Contact Form - Mobile friendly inputs */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative p-6 sm:p-12 rounded-[2rem] md:rounded-[2.5rem] bg-neutral-900/30 border border-white/5 backdrop-blur-3xl"
        >
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-neutral-500 ml-2">Name</label>
                <input 
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  type="text" 
                  placeholder="Name" 
                  className="w-full bg-black/50 border border-white/10 rounded-2xl px-5 md:px-6 py-3 md:py-4 text-white focus:outline-none focus:border-purple-500 transition-colors text-sm"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-neutral-500 ml-2">Email</label>
                <input 
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  type="email" 
                  placeholder="mail@example.com" 
                  className="w-full bg-black/50 border border-white/10 rounded-2xl px-5 md:px-6 py-3 md:py-4 text-white focus:outline-none focus:border-purple-500 transition-colors text-sm"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-neutral-500 ml-2">Message</label>
              <textarea 
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                rows="5" 
                placeholder="Let's build something scalable together..." 
                className="w-full bg-black/50 border border-white/10 rounded-3xl px-5 md:px-6 py-3 md:py-4 text-white focus:outline-none focus:border-purple-500 transition-colors resize-none text-sm"
              />
            </div>

            <div className="pt-4">
              <StatefulButton onClick={handleSend} className="w-full py-4 md:py-5 text-sm uppercase tracking-widest font-bold">
                Send Message
              </StatefulButton>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}