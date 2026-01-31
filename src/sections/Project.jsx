import { motion } from "framer-motion";
import { ExternalLink, Github, Layers, Cpu, ArrowUpRight, ShoppingCart } from "lucide-react";

const projectData = [
  {
    title: "MENTORMATE",
    role: "Full Stack Solo Project",
    desc: "A comprehensive MERN ecosystem featuring AI chatbots and WebRTC sessions for 150+ students.",
    tech: ["React", "Socket.IO", "MongoDB", "Razorpay"],
    icon: <Cpu size={20} />,
    image: "/mentor-mate-screenshot.png", 
    link: "https://mentor-mate-front-end.vercel.app/",
    github: "https://github.com/harshadmt/Mentor-Mate.git",
    className: "lg:col-span-2",
  },
  {
    title: "LOCAFY",
    role: "Microservices Architecture",
    desc: "A Dockerized service discovery platform leveraging gRPC for high-performance communication.",
    tech: ["TypeScript", "PostgreSQL", "Docker", "gRPC"],
    icon: <Layers size={20} />,
    image: "/locafy-screenshot.jpg", 
    link: "https://locafyy.netlify.app/",
    github: "https://github.com/harshadmt",
    className: "lg:col-span-1",
  },
  {
    title: "WOOFYBITE",
    role: "E-Commerce Platform",
    desc: "A specialized pet food store featuring wholesome ingredients, dynamic cart logic, and category filtering.",
    tech: ["React", "Tailwind CSS", "Context API", "Vercel"],
    icon: <ShoppingCart size={20} />,
    image: "/woofybite-screenshot.jpg", // Ensure this image is in your public folder
    link: "https://woofybites-project.vercel.app/",
    github: "https://github.com/harshadmt", // Update if you have a specific repo link
    className: "lg:col-span-1",
  }
];

export default function Project() {
  return (
    <section className="py-32 px-6 max-w-7xl mx-auto bg-[#050505]">
      {/* Header with unique vertical line decoration */}
      <div className="flex flex-col md:flex-row justify-between items-start mb-20 gap-8">
        <div className="relative pl-8 border-l border-neutral-800">
          <h2 className="text-6xl md:text-8xl font-black tracking-tighter text-white">
            SELECTED<br />
            <span className="text-neutral-700 italic font-light">WORKS</span>
          </h2>
          <div className="absolute top-0 left-0 w-1 h-12 bg-purple-500" />
        </div>
        <p className="text-neutral-500 text-sm uppercase tracking-[0.4em] max-w-xs md:text-right font-mono">
          Focused on scalable systems & high-performance architecture.
        </p>
      </div>

      {/* Changed lg:grid-cols-3 to md:grid-cols-2 for better flow with 3 projects */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projectData.map((project, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className={`group relative h-[600px] overflow-hidden rounded-[3rem] bg-neutral-900/20 border border-white/5 ${project.className}`}
          >
            {/* Project Image - Reveal on hover */}
            <div className="absolute inset-0 z-0">
              <img 
                src={project.image} 
                alt={project.title}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 opacity-20 group-hover:opacity-40"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/60 to-transparent" />
            </div>

            <div className="relative h-full p-10 flex flex-col justify-between z-10">
              <div className="flex justify-between items-start">
                <div className="w-12 h-12 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 flex items-center justify-center text-purple-400 group-hover:scale-110 group-hover:bg-purple-500 group-hover:text-white transition-all duration-500">
                  {project.icon}
                </div>
                <div className="flex gap-2">
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-black/50 border border-white/10 text-white opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                    <Github size={18} />
                  </a>
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-purple-500 text-white opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-75">
                    <ArrowUpRight size={18} />
                  </a>
                </div>
              </div>

              <div className="transform group-hover:-translate-y-4 transition-transform duration-500">
                <span className="text-[10px] font-bold tracking-[0.4em] text-purple-500 uppercase mb-4 block">
                  {project.role}
                </span>
                <h3 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-none">
                  {project.title}
                </h3>
                
                <div className="max-h-0 opacity-0 group-hover:max-h-52 group-hover:opacity-100 transition-all duration-700 ease-in-out">
                  <p className="text-neutral-400 text-base mb-8 max-w-lg font-light">
                    {project.desc}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span key={t} className="text-[10px] font-mono px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-neutral-500">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}