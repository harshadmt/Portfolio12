import LogoLoop from '../components/LogoLoop';
import { 
  SiReact, SiNodedotjs, SiExpress, SiMongodb, 
  SiPostgresql, SiTypescript, SiTailwindcss, 
  SiDocker, SiRedux, SiGit, SiPostman, SiJavascript 
} from 'react-icons/si';

const techSkills = [
  { node: <SiReact />, title: "React", href: "https://react.dev" },
  { node: <SiNodedotjs />, title: "Node.js", href: "https://nodejs.org" },
  { node: <SiExpress />, title: "Express.js", href: "https://expressjs.com" },
  { node: <SiMongodb />, title: "MongoDB", href: "https://www.mongodb.com" },
  { node: <SiPostgresql />, title: "PostgreSQL", href: "https://www.postgresql.org" },
  { node: <SiTypescript />, title: "TypeScript", href: "https://www.typescriptlang.org" },
  { node: <SiJavascript />, title: "JavaScript", href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
  { node: <SiTailwindcss />, title: "Tailwind CSS", href: "https://tailwindcss.com" },
  { node: <SiRedux />, title: "Redux", href: "https://redux.js.org" },
  { node: <SiDocker />, title: "Docker", href: "https://www.docker.com" },
  { node: <SiGit />, title: "Git", href: "https://git-scm.com" },
  { node: <SiPostman />, title: "Postman", href: "https://www.postman.com" },
];

export default function Skills() {
  return (
    <section className="py-24 bg-[#050505] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <h2 className="text-3xl md:text-5xl font-black tracking-tighter text-white">
          TECH <span className="text-purple-500 underline decoration-white/10 underline-offset-8">STACK</span>
        </h2>
        <p className="mt-4 text-neutral-400 max-w-lg">
          A collection of technologies I use to build scalable MERN architectures and high-performance microservices.
        </p>
      </div>

      <div className="relative border-y border-white/5 py-10 bg-white/5 backdrop-blur-3xl">
        <LogoLoop
          logos={techSkills}
          speed={30} // Slower speed for a premium feel
          direction="left"
          logoHeight={50}
          gap={80}
          hoverSpeed={10} // Decelerates but doesn't stop on hover
          scaleOnHover={true}
          fadeOut={true}
          fadeOutColor="#050505" // Matches your background
          ariaLabel="Technology stack"
        />
      </div>
    </section>
  );
}