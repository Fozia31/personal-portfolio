import {
  Layout,
  Server,
  Cloud,
  Wrench,
  Globe,
  Code2,
} from 'lucide-react';
import {
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiTypescript,
  SiFramer,
  SiFigma,
  SiNodedotjs,
  SiExpress,
  SiPython,
  SiMongodb,
  SiPostgresql,
  SiRedis,
  SiGraphql,
  SiDocker,
  SiGithubactions,
  SiVercel,
  SiNginx,
  SiGit,
  SiPostman,
  SiJest,
} from 'react-icons/si';
import { FaAws } from 'react-icons/fa';

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend & Design",
      subtitle: "Fast, responsive interfaces users love",
      icon: <Layout size={20} />,
      accent: "from-violet-500 to-fuchsia-500",
      iconColor: "text-violet-400",
      skills: [
        { name: "React", icon: <SiReact className="text-[#61DAFB]" /> },
        { name: "Next.js", icon: <SiNextdotjs className="text-text" /> },
        { name: "TypeScript", icon: <SiTypescript className="text-[#3178C6]" /> },
        { name: "Tailwind CSS", icon: <SiTailwindcss className="text-[#06B6D4]" /> },
        { name: "Framer Motion", icon: <SiFramer className="text-[#0055FF]" /> },
        { name: "Figma", icon: <SiFigma className="text-[#F24E1E]" /> },
      ]
    },
    {
      title: "Backend & Databases",
      subtitle: "Reliable servers and secure data storage",
      icon: <Server size={20} />,
      accent: "from-blue-500 to-cyan-400",
      iconColor: "text-blue-400",
      skills: [
        { name: "Node.js", icon: <SiNodedotjs className="text-[#339933]" /> },
        { name: "Express.js", icon: <SiExpress className="text-text" /> },
        { name: "Python", icon: <SiPython className="text-[#3776AB]" /> },
        { name: "MongoDB", icon: <SiMongodb className="text-[#47A248]" /> },
        { name: "PostgreSQL", icon: <SiPostgresql className="text-[#4169E1]" /> },
        { name: "Redis", icon: <SiRedis className="text-[#DC382D]" /> },
      ]
    },
    {
      title: "APIs & Cloud",
      subtitle: "Smooth integrations and scalable hosting",
      icon: <Cloud size={20} />,
      accent: "from-emerald-400 to-teal-500",
      iconColor: "text-emerald-400",
      skills: [
        { name: "REST APIs", icon: <Globe size={20} className="text-cyan-400" /> },
        { name: "GraphQL", icon: <SiGraphql className="text-[#E10098]" /> },
        { name: "AWS", icon: <FaAws className="text-[#FF9900]" /> },
        { name: "Docker", icon: <SiDocker className="text-[#2496ED]" /> },
        { name: "Vercel", icon: <SiVercel className="text-text" /> },
        { name: "GitHub Actions", icon: <SiGithubactions className="text-[#2088FF]" /> },
      ]
    },
    {
      title: "Tools & Quality",
      subtitle: "Clean code, testing, and smooth delivery",
      icon: <Wrench size={20} />,
      accent: "from-amber-400 to-orange-500",
      iconColor: "text-amber-400",
      skills: [
        { name: "Git & GitHub", icon: <SiGit className="text-[#F05032]" /> },
        { name: "VS Code", icon: <Code2 size={20} className="text-[#007ACC]" /> },
        { name: "Postman", icon: <SiPostman className="text-[#FF6C37]" /> },
        { name: "Jest", icon: <SiJest className="text-[#C21325]" /> },
        { name: "Nginx", icon: <SiNginx className="text-[#009639]" /> },
      ]
    }
  ];

  return (
    <section id="skills" className="section relative overflow-hidden">
      {/* Soft Background Glows */}
      <div className="absolute top-1/4 -left-48 w-80 h-80 bg-accent-purple/10 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-1/4 -right-48 w-80 h-80 bg-accent-blue/10 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="container relative z-10 max-w-5xl">
        <div className="text-center mb-14 reveal">
          <span className="text-accent-neon text-xs uppercase tracking-[3px] font-bold block mb-3">Expertise</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-text">
            Tools & <span className="gradient-text">Technologies</span>
          </h2>
          <p className="mt-3 text-muted max-w-xl mx-auto text-base md:text-lg">
            Everything I use to design, build, and launch your product.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((category, idx) => (
            <div
              key={category.title}
              className="glass-panel p-6 sm:p-7 reveal group relative overflow-hidden hover:-translate-y-1 transition-all duration-300"
              style={{ animationDelay: `${idx * 0.08}s` }}
            >
              {/* Subtle top accent line */}
              <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${category.accent} opacity-60 group-hover:opacity-100 transition-opacity`}></div>

              <div className="flex items-center gap-3.5 mb-6">
                <div className={`p-2.5 rounded-xl bg-accent-purple/10 border border-glass-border ${category.iconColor} group-hover:scale-110 transition-transform duration-300`}>
                  {category.icon}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-text leading-snug">{category.title}</h3>
                  <p className="text-xs text-muted">{category.subtitle}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex flex-col items-center justify-center gap-2 p-3.5 rounded-xl bg-white/[0.03] dark:bg-white/[0.04] border border-glass-border hover:border-accent-purple/40 hover:bg-accent-purple/[0.06] hover:-translate-y-0.5 transition-all duration-200 text-center"
                  >
                    <span className="text-2xl flex items-center justify-center">{skill.icon}</span>
                    <span className="text-xs sm:text-sm font-medium text-text">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
