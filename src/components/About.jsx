import { Target, Package, Code2, Sparkles, MapPin, GraduationCap, Download } from 'lucide-react';
import profileImg from '../assets/foziya.png';

const stats = [
  { value: '2+', label: 'Years Experience' },
  { value: '10+', label: 'Projects Built' },
  { value: '99%', label: 'Code Quality' },
];

const highlights = [
  {
    icon: Code2,
    title: 'Problem Solver',
    desc: 'Strong foundation in Data Structures and Algorithms, breaking complex problems into clean, fast solutions.',
    color: 'text-accent-purple bg-accent-purple/10 border-accent-purple/20',
  },
  {
    icon: Target,
    title: 'A2SVian (Google-Backed)',
    desc: 'Trained in an elite engineering cohort focused on algorithms, system design, and high-impact software.',
    color: 'text-accent-blue bg-accent-blue/10 border-accent-blue/20',
  },
  {
    icon: Package,
    title: 'Product Thinker',
    desc: 'Focused on building practical, user-friendly web and AI applications that solve real-world problems.',
    color: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
  },
];

const About = () => {
  return (
    <section id="about" className="section relative overflow-hidden">
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-accent-purple/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-accent-blue/8 rounded-full blur-[100px] pointer-events-none" />

      <div className="container relative z-10 max-w-5xl">
        {/* Section Header */}
        <div className="text-center mb-14 reveal">
          <span className="text-accent-neon text-xs uppercase tracking-[3px] font-semibold flex items-center justify-center gap-2 mb-3">
            <Sparkles size={14} /> Get to know me
          </span>
          <h2 className="text-4xl md:text-5xl font-bold">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-muted mt-3 max-w-xl mx-auto text-base">
            Software engineer focused on clean code, scalable systems, and practical AI.
          </p>
        </div>

        {/* Main Row: Profile Card + Bio & Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
          {/* Left – Profile Card */}
          <div className="glass-panel p-6 reveal flex flex-col items-center justify-center lg:col-span-4">
            <div className="relative w-40 h-40 mb-5 rounded-2xl overflow-hidden border border-glass-border shadow-lg bg-glass-bg">
              <img
                src={profileImg}
                alt="Foziya Damtew"
                className="w-full h-full object-cover object-center"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
              <div
                className="w-full h-full bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900 flex items-center justify-center text-4xl font-bold text-muted"
                style={{ display: 'none' }}
              >
                FD
              </div>
            </div>

            <h3 className="text-xl font-bold text-text mb-1">Foziya Damtew</h3>
            <p className="text-accent-purple font-medium text-sm mb-4">Software Engineer</p>

            <div className="flex flex-col gap-2.5 text-sm text-muted mb-5 w-full px-2">
              <span className="flex items-center gap-2.5"><MapPin size={15} className="text-accent-blue shrink-0" /> Adama, Ethiopia</span>
              <span className="flex items-center gap-2.5"><GraduationCap size={15} className="text-accent-purple shrink-0" /> BSc Software Engineering</span>
            </div>

            <a href="/cv.pdf" download className="btn btn-outline text-sm w-full py-2.5">
              <Download size={16} /> Download Resume
            </a>
          </div>

          {/* Right – Clean Bio + 3-Col Stats */}
          <div className="flex flex-col gap-6 lg:col-span-8">
            <div className="glass-panel p-7 sm:p-8 reveal flex-1 flex flex-col justify-center">
              <h4 className="text-2xl sm:text-3xl font-bold text-text mb-4 leading-snug">
                Building <span className="gradient-text">scalable web apps</span> &amp; <span className="gradient-text">smart AI products</span>.
              </h4>
              <p className="text-muted leading-relaxed mb-4 text-sm sm:text-base">
                I'm <strong className="text-text font-semibold">Foziya Damtew</strong>, a Software Engineer based in Ethiopia. I specialize in full-stack web development (React, Next.js, Node.js, Python) and integrating machine learning models into real-world applications.
              </p>
              <p className="text-muted leading-relaxed text-sm sm:text-base">
                Trained at <strong className="text-emerald-400 font-semibold">A2SV (backed by Google)</strong> and experienced through internships at <strong className="text-text font-semibold">INSA</strong> and <strong className="text-text font-semibold">A2SV</strong>, I focus on writing reliable, maintainable code that delivers real value to users.
              </p>
            </div>

            {/* 3-Column Stats */}
            <div className="glass-panel p-5 reveal">
              <div className="grid grid-cols-3 gap-4 text-center">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <p className="text-2xl sm:text-3xl font-extrabold gradient-text mb-0.5">{stat.value}</p>
                    <p className="text-muted text-[11px] sm:text-xs uppercase tracking-wider font-medium">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 3 Clean Highlight Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="glass-panel p-6 reveal hover:-translate-y-1 transition-all duration-300">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 border ${item.color}`}>
                  <Icon size={20} />
                </div>
                <h4 className="text-base font-bold text-text mb-1.5">{item.title}</h4>
                <p className="text-muted text-sm leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;
