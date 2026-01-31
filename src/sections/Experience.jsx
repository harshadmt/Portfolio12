import { motion } from "framer-motion";
import { Briefcase, Calendar, CheckCircle2, Zap, GraduationCap } from "lucide-react";

const careerData = [
  {
    type: "experience",
    company: "Bridgeon Solutions",
    location: "Kerala",
    role: "MERN Stack Developer",
    period: "Jan 2025 - Present", // [cite: 20]
    description: "Leading end-to-end delivery of scalable modules and microservices architectures.", // [cite: 9, 10]
    achievements: [
      "Led development of 10+ RESTful APIs, improving data efficiency by 20%.", // [cite: 21]
      "Built 20+ responsive UI components, reducing page load time by 30%.", // [cite: 22]
      "Improved MongoDB performance by 15% through strategic indexing.", // [cite: 23]
      "Integrated Razorpay, Socket.IO, and WebRTC video calling features.", // [cite: 24]
      "Collaborated on microservices integrating MERN and .NET Core." // [cite: 25]
    ],
    skills: ["Node.js", "React", "MongoDB", "Microservices", "WebRTC"] // [cite: 12, 13]
  },
  {
    type: "education",
    company: "PVS College of Arts and Science",
    location: "Calicut University",
    role: "Bachelor of Commerce (B.Com)", // [cite: 45]
    period: "2020 - 2023", // [cite: 45]
    description: "Completed undergraduate studies with a focus on commerce and business fundamentals.", // [cite: 45]
    achievements: [
      "Foundational knowledge in business management and financial accounting.", // [cite: 45]
      "Developed strong analytical and problem-solving mindsets.", // [cite: 45]
      "Balanced academic excellence with self-taught programming milestones." // [cite: 8]
    ],
    skills: ["Analytics", "Business Fundamentals", "Accounting"] // [cite: 45]
  }
];

export default function Experience() {
  return (
    <section className="py-20 md:py-32 px-4 sm:px-6 max-w-4xl mx-auto bg-[#050505]">
      {/* Centered Header */}
      <div className="flex flex-col items-center mb-16 md:mb-24 text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="p-3 rounded-2xl bg-purple-500/10 border border-purple-500/20 text-purple-500 mb-6"
        >
          <Briefcase size={28} />
        </motion.div>
        <h2 className="text-3xl sm:text-5xl md:text-7xl font-black tracking-tighter text-white uppercase">
          Career <span className="text-neutral-800">&</span> Education
        </h2>
      </div>

      {/* Top-to-Bottom Stacked Layout */}
      <div className="space-y-12 md:space-y-20">
        {careerData.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="group relative"
          >
            {/* Minimalist Vertical Indicator */}
            <div className="hidden md:block absolute -left-12 top-0 bottom-0 w-px bg-gradient-to-b from-purple-500 to-transparent opacity-20 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="relative p-6 sm:p-10 rounded-[2rem] bg-neutral-900/30 border border-white/5 backdrop-blur-3xl hover:border-purple-500/30 transition-all duration-500 overflow-hidden">
              {/* Subtle Animated Background Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#050505] border border-purple-500/30 flex items-center justify-center text-purple-500">
                    {item.type === "experience" ? <Zap size={20} /> : <GraduationCap size={20} />}
                  </div>
                  <div>
                    <h3 className="text-xl md:text-3xl font-bold text-white leading-tight">{item.role}</h3>
                    <span className="text-neutral-500 font-medium text-sm md:text-base">
                      {item.company} • {item.location}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-purple-400 font-mono text-[10px] md:text-xs tracking-widest uppercase bg-purple-500/5 px-3 py-1.5 rounded-full border border-purple-500/10 self-start md:self-center">
                  <Calendar size={14} /> {item.period}
                </div>
              </div>

              <p className="text-neutral-400 mb-8 text-sm md:text-lg leading-relaxed font-light max-w-3xl">
                {item.description}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 mb-8">
                <ul className="space-y-3">
                  {item.achievements.map((point, idx) => (
                    <li key={idx} className="flex gap-3 text-xs md:text-sm text-neutral-300 items-start">
                      <CheckCircle2 size={16} className="text-purple-500 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                
                <div className="flex flex-wrap gap-2 h-fit md:justify-end md:items-start">
                  {item.skills.map((skill) => (
                    <span key={skill} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[9px] md:text-[10px] font-bold text-white/50 uppercase tracking-tighter">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}