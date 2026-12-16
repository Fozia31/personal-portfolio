import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ExternalLink, X, Target, Lightbulb, Layers } from 'lucide-react';
import { SiGithub } from 'react-icons/si';

const projectsData = [
  {
    id: 'nexus-cafe',
    title: 'Nexus Cafe ERP',
    desc: 'Enterprise-grade SaaS platform for café and restaurant management, built to digitize daily operations with real-time updates.',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2647&auto=format&fit=crop',
    tags: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'Socket.IO'],
    demo: '#',
    github: 'https://github.com/Fozia31/nexus-cafe-saas',
    details: {
      problem: 'Cafés and restaurants often rely on disconnected tools for orders, inventory, and analytics, slowing down daily operations.',
      solution: 'Built a full-featured SaaS ERP with Next.js App Router, Shadcn/Radix UI, TanStack Query, Zustand, and Socket.IO for real-time updates and Recharts analytics.',
      tech: 'Next.js 16, React 19, TypeScript, Tailwind CSS 4, Shadcn UI, Radix UI, TanStack Query, Zustand, React Hook Form + Zod, Socket.IO, Recharts.'
    }
  },
  {
    id: 'gorzo',
    title: 'Gorzo Healthcare Platform',
    desc: 'Full-stack healthcare platform connecting doctors and patients with AI assistance, real-time messaging, and payment processing.',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2670&auto=format&fit=crop',
    tags: ['Next.js', 'Node.js', 'Express', 'MongoDB', 'WebSockets'],
    demo: '#',
    github: 'https://github.com/Fozia31/Gorzo',
    details: {
      problem: 'Patients and doctors need a unified platform for consultations, real-time messaging, content engagement, and secure payments.',
      solution: 'Architected a decoupled Next.js frontend and Express/MongoDB backend featuring role-based user/doctor/admin management, AI conversational assistance, and WebSockets.',
      tech: 'Frontend: Next.js, React. Backend: Node.js, Express, MongoDB, WebSocket support, AI integration, Payment processing.'
    }
  },
  {
    id: 'astu-complaint',
    title: 'ASTU Complaint System',
    desc: 'Role-based complaint management platform for Adama Science & Technology University with JWT auth and AI RAG support.',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2670&auto=format&fit=crop',
    tags: ['React', 'Node.js', 'MongoDB', 'JWT', 'AI RAG'],
    demo: '#',
    github: 'https://github.com/Fozia31/astu-complaint-system',
    details: {
      problem: 'University students and staff lacked a streamlined, transparent digital workflow to submit, track, and resolve campus complaints.',
      solution: 'Developed a full-stack role-based platform with secure JWT authentication and AI-powered Retrieval-Augmented Generation (RAG) for faster issue resolution.',
      tech: 'Frontend: React. Backend: Node.js, Express, MongoDB, JWT Authentication, AI RAG pipeline.'
    }
  },
  {
    id: 'ai-chatbot',
    title: 'AI ChatBot (Groq Llama 3.3)',
    desc: 'Full-stack AI chatbot featuring a sleek React + TypeScript interface and a fast Bun + Express backend powered by Groq Llama 3.3.',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2670&auto=format&fit=crop',
    tags: ['React', 'TypeScript', 'Bun', 'Express', 'Groq AI'],
    demo: '#',
    github: 'https://github.com/Fozia31/ChatBot',
    details: {
      problem: 'Delivering low-latency, responsive AI conversations requires both a clean chat UI and an ultra-fast backend API.',
      solution: 'Built a Vite + React + TypeScript frontend styled with Tailwind CSS 4 and shadcn/ui, connected to a Bun + Express backend running Groq Llama 3.3-70b-versatile.',
      tech: 'Frontend: Vite, React, TypeScript, Tailwind CSS 4, shadcn/ui, Lucide. Backend: Bun, Express, Groq SDK, Zod.'
    }
  },
  {
    id: 'grantflow',
    title: 'GrantFlow Platform',
    desc: 'A responsive frontend web application for grant discovery and management, featuring interactive dashboards and analytics.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto=format&fit=crop',
    tags: ['React', 'Tailwind CSS', 'Vite'],
    demo: 'https://grant-flow-sigma.vercel.app/',
    github: 'https://github.com/Fozia31/GrantFlow',
    details: {
      problem: 'Needed an intuitive and interactive user interface for grant discovery and performance analytics.',
      solution: 'Developed a responsive frontend dashboard with interactive charts, state management, and modern UI components.',
      tech: 'Frontend logic built entirely with React, utilizing modern hooks and context for state management.'
    }
  },
  {
    id: 'ecommerce',
    title: 'E-commerce Web Application',
    desc: 'A full-stack e-commerce web application featuring a responsive, dynamic frontend and a robust backend API.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=2670&auto=format&fit=crop',
    tags: ['React 19', 'Node.js', 'Express.js 5', 'Tailwind CSS v4'],
    demo: 'https://e-commerce-olive-delta.vercel.app/',
    github: 'https://github.com/CSEC-PROJECT/E-commerce',
    details: {
      problem: 'Building a full-stack e-commerce solution with responsive frontend and robust backend.',
      solution: 'Developed a dynamic frontend with React 19, Tailwind CSS v4, Radix UI, and Shadcn UI. Created a backend API using Node.js and Express.js 5.',
      tech: 'Frontend: React 19, Tailwind CSS, Radix UI. Backend: Node.js, Express.js 5, CORS, dotenv.'
    }
  }
];

const Projects = () => {
  const [activeProject, setActiveProject] = useState(null);

  useEffect(() => {
    document.body.style.overflow = activeProject ? 'hidden' : 'auto';
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    if (activeProject) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeProject]);

  const openModal = (project) => {
    setActiveProject(project);
  };

  const closeModal = () => {
    setActiveProject(null);
  };

  return (
    <section id="projects" className="section relative overflow-hidden">
      <div className="container">
        <div className="text-center mb-16 reveal">
          <span className="text-accent-neon text-sm uppercase tracking-[2px] font-semibold block mb-2">What I've built</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured <span className="gradient-text">Projects</span></h2>
          <p className="text-muted max-w-lg mx-auto">Click any project card to see the full case study</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project, index) => (
            <div 
              key={project.id} 
              className="glass-panel overflow-hidden group hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.3)] hover:border-accent-purple/40 transition-all duration-500 flex flex-col reveal" 
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative h-56 overflow-hidden">
                <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-bg/70 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <button className="btn btn-outline" onClick={() => openModal(project)}>
                    View Case Study →
                  </button>
                </div>
              </div>
              
              <div className="p-6 flex-grow flex flex-col">
                <div className="flex items-center gap-2 mb-2 text-xs font-medium text-emerald-400">
                  <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse shadow-[0_0_5px_#10b981]"></span> 
                  {project.demo !== '#' ? 'Live Demo' : 'GitHub Project'}
                </div>
                <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                <p className="text-muted text-sm mb-6 flex-grow">{project.desc}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-xs px-3 py-1 rounded-full bg-black/5 dark:bg-white/5 border border-glass-border text-muted">{tag}</span>
                  ))}
                </div>
                <div className="flex gap-4">
                  {project.demo !== '#' ? (
                    <a href={project.demo} target="_blank" rel="noopener noreferrer" className="flex-1 btn btn-primary py-2 text-sm !rounded-xl">
                      <ExternalLink size={16} /> Live Demo
                    </a>
                  ) : (
                    <button onClick={() => openModal(project)} className="flex-1 btn btn-primary py-2 text-sm !rounded-xl">
                      Case Study →
                    </button>
                  )}
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex-1 btn btn-ghost py-2 text-sm !rounded-xl border border-glass-border">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.24c3-.3 6-1.5 6-6.76a5.2 5.2 0 0 0-1.5-3.8 4.8 4.8 0 0 0-.1-3.8s-1.2-.4-3.9 1.4a13.3 13.3 0 0 0-7 0c-2.7-1.8-3.9-1.4-3.9-1.4a4.8 4.8 0 0 0-.1 3.8 5.2 5.2 0 0 0-1.5 3.8c0 5.2 3 6.4 6 6.76-.7.6-1 1.5-1 3.24V22" /><path d="M9 20c-3 1-5-1-6-3" /></svg> GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Case Study Modal (rendered in portal above navbar) */}
      {activeProject &&
        createPortal(
          <div
            className="fixed inset-0 bg-black/60 dark:bg-black/80 backdrop-blur-md z-[100] flex items-center justify-center p-4 sm:p-6 animate-fadeIn"
            onClick={closeModal}
          >
            <div
              className="bg-bg border border-glass-border rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto relative shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top Cover Image + Title */}
              <div className="relative h-52 sm:h-60 overflow-hidden rounded-t-3xl">
                <img
                  src={activeProject.image}
                  alt={activeProject.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/50 to-black/20" />
                <button
                  onClick={closeModal}
                  aria-label="Close modal"
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/50 hover:bg-black/75 text-white backdrop-blur-md border border-white/15 flex items-center justify-center transition-colors"
                >
                  <X size={18} />
                </button>

                <div className="absolute bottom-4 left-6 right-6">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-accent-purple/20 text-accent-neon border border-accent-purple/30 backdrop-blur-md mb-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    {activeProject.demo !== '#' ? 'Live Project' : 'Case Study'}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-text leading-tight">
                    {activeProject.title}
                  </h2>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-6 sm:p-8 space-y-6">
                <p className="text-muted text-sm sm:text-base leading-relaxed">
                  {activeProject.desc}
                </p>

                {/* Problem & Solution Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-glass-bg border border-glass-border">
                    <div className="flex items-center gap-2 text-accent-neon font-semibold text-sm mb-2">
                      <Target size={16} /> Challenge
                    </div>
                    <p className="text-muted text-sm leading-relaxed">
                      {activeProject.details.problem}
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-glass-bg border border-glass-border">
                    <div className="flex items-center gap-2 text-accent-purple font-semibold text-sm mb-2">
                      <Lightbulb size={16} /> Solution
                    </div>
                    <p className="text-muted text-sm leading-relaxed">
                      {activeProject.details.solution}
                    </p>
                  </div>
                </div>

                {/* Tech Stack */}
                <div className="p-4 rounded-2xl bg-glass-bg border border-glass-border">
                  <div className="flex items-center gap-2 text-text font-semibold text-sm mb-3">
                    <Layers size={16} className="text-accent-blue" /> Tech Stack
                  </div>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {activeProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full bg-black/5 dark:bg-white/5 border border-glass-border text-xs font-medium text-text"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p className="text-xs text-muted leading-relaxed">
                    {activeProject.details.tech}
                  </p>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  {activeProject.demo !== '#' && (
                    <a
                      href={activeProject.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 btn btn-primary py-3 text-sm !rounded-xl"
                    >
                      <ExternalLink size={16} /> Live Demo
                    </a>
                  )}
                  <a
                    href={activeProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 btn btn-outline py-3 text-sm !rounded-xl"
                  >
                    <SiGithub size={16} /> View on GitHub
                  </a>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
};

export default Projects;
