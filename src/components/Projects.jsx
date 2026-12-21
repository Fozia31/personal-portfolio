import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ExternalLink, X, Target, Lightbulb, Layers, ArrowUpRight } from 'lucide-react';
import { SiGithub } from 'react-icons/si';

const projectsData = [
  {
    id: 'esuas',
    category: 'Full-Stack',
    title: 'Esuas (እሷስ) — Safety & Rights Platform',
    desc: 'Multilingual safety, consent, and rights education platform grounded in Ethiopian homes, schools, campuses, and workplaces.',
    image: '/projects/esuas.jpg',
    tags: ['React', 'Next.js', 'Tailwind CSS', 'Multilingual'],
    demo: '#',
    github: 'https://github.com/Fozia31',
    details: {
      problem: 'Students, families, and workplaces needed accessible, culturally grounded education on consent, body safety, digital safety, and Ethiopian law.',
      solution: 'Built an age-tailored learning platform with four structured paths (Little Learners, Know Your Rights, Campus and Work, and Home and Family), interactive scenarios, and multilingual support.',
      tech: 'React, Next.js, Tailwind CSS, Multilingual UI, Age-Tailored Learning Paths.'
    }
  },
  {
    id: 'mesob-market',
    category: 'Full-Stack',
    title: 'Mesob Market',
    desc: 'Full-stack e-commerce marketplace with category & price filtering, live product search, ETB pricing, and an AI shopping assistant.',
    image: '/projects/mesob-market.jpg',
    tags: ['React', 'Node.js', 'Express', 'Tailwind CSS'],
    demo: '#',
    github: 'https://github.com/Fozia31',
    details: {
      problem: 'Shoppers and sellers needed a clean local marketplace supporting ETB pricing, multi-category discovery, and fast product filtering.',
      solution: 'Built a responsive storefront and dashboard with real-time search, category & price-range filters, ratings, dark/light mode, and an integrated AI assistant.',
      tech: 'React, Node.js, Express, Tailwind CSS, Product Filtering, AI Assistant.'
    }
  },
  {
    id: 'nexus-cafe',
    category: 'Full-Stack',
    title: 'Nexus Cafe ERP',
    desc: 'Enterprise-grade SaaS platform for café and restaurant management with real-time updates.',
    image: '/projects/nexus-cafe.svg',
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
    category: 'Full-Stack',
    title: 'Gorzo Healthcare Platform',
    desc: 'Full-stack healthcare platform connecting doctors and patients with AI assistance and real-time chat.',
    image: '/projects/gorzo.jpg',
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
    category: 'AI & ML',
    title: 'ASTU Complaint System',
    desc: 'Role-based complaint management platform for ASTU with JWT auth and AI RAG support.',
    image: '/projects/astu-complaint.jpg',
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
    category: 'AI & ML',
    title: 'AI ChatBot (Groq Llama 3.3)',
    desc: 'Full-stack AI chatbot with a sleek React + TypeScript UI and fast Bun + Express backend.',
    image: '/projects/ai-chatbot.svg',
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
    category: 'Frontend',
    title: 'GrantFlow Platform',
    desc: 'Responsive web application for grant discovery and management with interactive analytics.',
    image: '/projects/grantflow.svg',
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
    category: 'Full-Stack',
    title: 'E-commerce Web Application',
    desc: 'Full-stack e-commerce platform featuring a responsive frontend and a robust REST API.',
    image: '/projects/ecommerce.svg',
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

const categories = ['All', 'Full-Stack', 'AI & ML', 'Frontend'];

const Projects = () => {
  const [activeProject, setActiveProject] = useState(null);
  const [activeFilter, setActiveFilter] = useState('All');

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

  const filteredProjects =
    activeFilter === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="section relative overflow-hidden">
      <div className="container max-w-6xl">
        <div className="text-center mb-10 reveal">
          <h2 className="text-4xl md:text-5xl font-bold mb-3">Selected <span className="gradient-text">Projects</span></h2>
          <p className="text-muted max-w-lg mx-auto text-base">Click any project to view the case study and code.</p>
        </div>

        {/* Clean Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 reveal">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 border ${
                activeFilter === category
                  ? 'bg-accent-purple text-white border-accent-purple shadow-sm'
                  : 'bg-glass-bg text-muted border-glass-border hover:text-text hover:border-accent-purple/40'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className="glass-panel overflow-hidden group hover:-translate-y-1.5 hover:border-accent-purple/40 transition-all duration-300 flex flex-col"
              style={{ animationDelay: `${index * 0.06}s` }}
            >
              <div
                onClick={() => openModal(project)}
                className="relative h-48 overflow-hidden cursor-pointer"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg/80 via-transparent to-transparent" />
                <span className="absolute top-3 left-3 text-[11px] font-medium px-2.5 py-1 rounded-full bg-black/60 text-white backdrop-blur-md border border-white/10">
                  {project.category}
                </span>
                <span className="absolute bottom-3 right-3 text-xs font-medium px-3 py-1.5 rounded-full bg-bg/90 text-text border border-glass-border opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center gap-1">
                  Case Study <ArrowUpRight size={13} />
                </span>
              </div>

              <div className="p-5 flex-grow flex flex-col">
                <h3
                  onClick={() => openModal(project)}
                  className="text-lg font-bold text-text mb-1.5 cursor-pointer group-hover:text-accent-neon transition-colors"
                >
                  {project.title}
                </h3>
                <p className="text-muted text-sm mb-4 line-clamp-2 flex-grow leading-relaxed">
                  {project.desc}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] px-2.5 py-1 rounded-md bg-black/5 dark:bg-white/5 border border-glass-border text-muted font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 3 && (
                    <span className="text-[11px] px-2 py-1 rounded-md text-muted font-medium">
                      +{project.tags.length - 3}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2.5 pt-3 border-t border-glass-border">
                  {project.demo !== '#' ? (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 btn btn-primary py-2 text-xs !rounded-xl"
                    >
                      <ExternalLink size={14} /> Live Demo
                    </a>
                  ) : (
                    <button
                      onClick={() => openModal(project)}
                      className="flex-1 btn btn-primary py-2 text-xs !rounded-xl"
                    >
                      Case Study
                    </button>
                  )}
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline py-2 px-3.5 text-xs !rounded-xl"
                  >
                    <SiGithub size={14} /> Code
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
            className="fixed inset-0 bg-black/60 dark:bg-black/80 backdrop-blur-md z-[100] flex items-center justify-center p-4 sm:p-6"
            onClick={closeModal}
          >
            <div
              className="bg-bg border border-glass-border rounded-3xl w-full max-w-xl max-h-[88vh] overflow-y-auto relative shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top Cover Image + Title */}
              <div className="relative h-48 sm:h-52 overflow-hidden rounded-t-3xl">
                <img
                  src={activeProject.image}
                  alt={activeProject.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/55 to-black/20" />
                <button
                  onClick={closeModal}
                  aria-label="Close modal"
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/50 hover:bg-black/75 text-white backdrop-blur-md border border-white/15 flex items-center justify-center transition-colors"
                >
                  <X size={18} />
                </button>

                <div className="absolute bottom-4 left-6 right-6">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-bg/80 text-accent-neon border border-glass-border backdrop-blur-md mb-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    {activeProject.category}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-text leading-tight">
                    {activeProject.title}
                  </h2>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-6 space-y-4">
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
                  <div className="flex flex-wrap gap-2">
                    {activeProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full bg-black/5 dark:bg-white/5 border border-glass-border text-xs font-medium text-text"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-3 pt-1">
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
