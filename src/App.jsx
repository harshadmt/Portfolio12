import React, { useState, useEffect } from "react";
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import Skills from './sections/Skills'; 
import Projects from './sections/Project';
import Experience from './sections/Experience';
import Contacts from './sections/Contact';
import Footer from './sections/Footer';
import Preloader from "./components/ui/Preloader"; // Import the loader

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Artificial delay to allow the counter to hit 100% 
    // This provides a premium entrance for your MERN portfolio [cite: 8, 10]
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3500); 
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="bg-[#050505] text-white min-h-screen selection:bg-purple-500/30">
      {/* 1. The Entrance Animation */}
      <Preloader isLoading={loading} />

      {/* 2. Main Content Wrapper */}
      {/* We use opacity-0 while loading to ensure a clean "reveal" */}
      <div className={loading ? "opacity-0" : "opacity-100 transition-opacity duration-1000"}>
        <Navbar />

        <section id="home">
          <Hero />
        </section>

        <section id="skills">
          <Skills />
        </section>
        
        <section id="projects">
          <Projects />
        </section>

        <section id="experience">
          <Experience />
        </section>

        <section id="contact">
          <Contacts />
        </section>
        
        {/* We use your custom Footer component which already includes the copyright */}
        <Footer />
      </div>
    </main>
  );
}

export default App;