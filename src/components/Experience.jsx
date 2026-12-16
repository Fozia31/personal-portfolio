const Experience = () => {
  return (
    <section id="experience" className="section relative overflow-hidden bg-[#FAF9FF]/60 dark:bg-[#17152A]/40">
      <div className="container">
        <div className="text-center mb-16 reveal">
          <span className="text-accent-neon text-sm uppercase tracking-[2px] font-semibold block mb-2">My journey</span>
          <h2 className="text-4xl md:text-5xl font-bold">Experience & <span className="gradient-text">Timeline</span></h2>
        </div>

        <div className="max-w-3xl mx-auto relative before:absolute before:inset-0 before:ml-5 md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-accent-purple before:via-accent-blue before:to-emerald-500">
          
          {/* Current */}
          <div className="relative pl-14 md:pl-0 mb-12 md:w-1/2 md:pr-12 group reveal">
            <div className="absolute left-3.5 md:left-auto md:-right-[7px] top-6 w-3.5 h-3.5 bg-accent-purple rounded-full shadow-[0_0_15px_#8b5cf6] z-10 transition-transform duration-300 group-hover:scale-150"></div>
            <div className="font-poppins font-bold text-xl text-accent-blue mb-2">2026</div>
            <div className="glass-panel p-6 hover:-translate-y-1 hover:shadow-xl transition-all duration-300 border-l-4 border-l-accent-purple">
              <div className="inline-block px-3 py-1 bg-accent-purple/20 text-accent-neon rounded text-xs font-semibold mb-4 border border-accent-purple/30">
                💼 Current
              </div>
              <h3 className="text-xl font-bold mb-2">Full Stack Developer — Freelance</h3>
              <p className="text-muted text-sm mb-4 leading-relaxed">Building full-stack MERN applications for clients across e-commerce, fintech, and productivity. Integrating payment gateways, real-time features, and cloud deployments.</p>
              <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs font-medium text-text/80">
                <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-accent-purple"></span>MERN Stack</span>
                <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-accent-blue"></span>Payment APIs</span>
                <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>Vercel Deploy</span>
              </div>
            </div>
          </div>

          {/* 2026 - INSA Internship */}
          <div className="relative pl-14 md:pl-12 md:ml-auto mb-12 md:w-1/2 group reveal" style={{ animationDelay: '0.1s' }}>
            <div className="absolute left-3.5 md:-left-[7px] top-6 w-3.5 h-3.5 bg-accent-blue rounded-full shadow-[0_0_15px_#3b82f6] z-10 transition-transform duration-300 group-hover:scale-150"></div>
            <div className="font-poppins font-bold text-lg text-accent-blue mb-2">June 2026 – September 2026</div>
            <div className="glass-panel p-6 hover:-translate-y-1 hover:shadow-xl transition-all duration-300 border-l-4 border-l-accent-blue">
              <div className="inline-block px-3 py-1 bg-accent-blue/15 text-blue-600 dark:text-blue-300 rounded text-xs font-semibold mb-4 border border-accent-blue/30">
                🛡️ Internship • Addis Ababa, Ethiopia
              </div>
              <h3 className="text-xl font-bold mb-1">Software Engineering Intern — AI Team</h3>
              <p className="text-accent-blue text-xs font-semibold mb-3">Information Network Security Administration (INSA)</p>
              <p className="text-muted text-sm mb-4 leading-relaxed">Worked on an AI-powered Keystroke Acoustic Recognition project, developing a Flutter mobile application and FastAPI backend integrated with a Random Forest machine learning model, achieving <strong className="text-text font-semibold">89.23% accuracy</strong>.</p>
              <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs font-medium text-text/80">
                <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>Python & FastAPI</span>
                <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>Flutter & Dart</span>
                <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-teal-400"></span>Machine Learning</span>
                <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>Random Forest</span>
              </div>
            </div>
          </div>

          {/* 2025 - A2SV */}
          <div className="relative pl-14 md:pl-0 mb-12 md:w-1/2 md:pr-12 group reveal" style={{ animationDelay: '0.15s' }}>
            <div className="absolute left-3.5 md:left-auto md:-right-[7px] top-6 w-3.5 h-3.5 bg-cyan-500 rounded-full shadow-[0_0_15px_#06b6d4] z-10 transition-transform duration-300 group-hover:scale-150"></div>
            <div className="font-poppins font-bold text-xl text-cyan-400 mb-2">2025</div>
            <div className="glass-panel p-6 hover:-translate-y-1 hover:shadow-xl transition-all duration-300 border-l-4 border-l-cyan-500">
              <div className="inline-block px-3 py-1 bg-cyan-500/15 text-cyan-600 dark:text-cyan-300 rounded text-xs font-semibold mb-4 border border-cyan-500/30">
                🎓 Internship
              </div>
              <h3 className="text-xl font-bold mb-1">Web Developer Intern</h3>
              <p className="text-cyan-400 text-xs font-semibold mb-3">Africa to Silicon Valley (A2SV)</p>
              <p className="text-muted text-sm mb-4 leading-relaxed">Built Next.js authentication flows (OAuth 2.0, JWT, NextAuth), enhanced UI/UX with Shadcn components, and wrote unit/E2E tests with Jest and Cypress.</p>
              <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs font-medium text-text/80">
                <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>Next.js</span>
                <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>OAuth & JWT</span>
                <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>Jest & Cypress</span>
              </div>
            </div>
          </div>

          {/* 2024 */}
          <div className="relative pl-14 md:pl-12 md:ml-auto mb-12 md:w-1/2 group reveal" style={{ animationDelay: '0.2s' }}>
            <div className="absolute left-3.5 md:-left-[7px] top-6 w-3.5 h-3.5 bg-emerald-500 rounded-full shadow-[0_0_15px_#10b981] z-10 transition-transform duration-300 group-hover:scale-150"></div>
            <div className="font-poppins font-bold text-xl text-emerald-500 mb-2">2024</div>
            <div className="glass-panel p-6 hover:-translate-y-1 hover:shadow-xl transition-all duration-300 border-l-4 border-l-emerald-500">
              <div className="inline-block px-3 py-1 bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 rounded text-xs font-semibold mb-4 border border-emerald-500/30">
                📚 Learning
              </div>
              <h3 className="text-xl font-bold mb-2">Learning & Building Projects</h3>
              <p className="text-muted text-sm mb-4 leading-relaxed">Deep-dived into the MERN stack, system design fundamentals, and data structures & algorithms. Built and shipped multiple portfolio projects to solidify skills.</p>
              <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs font-medium text-text/80">
                <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-gray-400"></span>DSA</span>
                <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-gray-400"></span>System Design</span>
                <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-gray-400"></span>Open Source</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Experience;
