import { useState } from 'react';
import { Mail, Send, CheckCircle2, AlertCircle, ArrowUpRight, MapPin } from 'lucide-react';
import { SiGithub } from 'react-icons/si';
import { FaLinkedin } from 'react-icons/fa';

const Contact = () => {
  const [status, setStatus] = useState(''); // '', 'sending', 'success', 'error'

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    const form = e.target;
    const formData = new FormData(form);

    try {
      const response = await fetch('https://formsubmit.co/ajax/foziyadamtew00@gmail.com', {
        method: 'POST',
        headers: {
          'Accept': 'application/json'
        },
        body: formData
      });

      if (response.ok) {
        setStatus('success');
        form.reset();
        setTimeout(() => setStatus(''), 5000);
      } else {
        setStatus('error');
        setTimeout(() => setStatus(''), 5000);
      }
    } catch (error) {
      console.error(error);
      setStatus('error');
      setTimeout(() => setStatus(''), 5000);
    }
  };

  const contactLinks = [
    {
      label: 'Email',
      value: 'foziyadamtew00@gmail.com',
      hint: 'Replies within 24 hours',
      href: 'mailto:foziyadamtew00@gmail.com',
      icon: <Mail size={20} />,
      color: 'text-accent-purple bg-accent-purple/10 group-hover:border-accent-purple/40',
      external: false,
    },
    {
      label: 'GitHub',
      value: 'github.com/Fozia31',
      hint: 'View code & repositories',
      href: 'https://github.com/Fozia31',
      icon: <SiGithub size={20} />,
      color: 'text-accent-blue bg-accent-blue/10 group-hover:border-accent-blue/40',
      external: true,
    },
    {
      label: 'LinkedIn',
      value: 'Foziya Damtew',
      hint: 'Connect professionally',
      href: 'https://www.linkedin.com/in/foziya-damtew-4ab859338/',
      icon: <FaLinkedin size={20} />,
      color: 'text-emerald-400 bg-emerald-400/10 group-hover:border-emerald-400/40',
      external: true,
    },
  ];

  return (
    <section id="contact" className="section relative overflow-hidden">
      <div className="absolute top-1/3 -left-48 w-80 h-80 bg-accent-purple/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 -right-48 w-80 h-80 bg-accent-blue/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="container max-w-5xl relative z-10">
        <div className="text-center mb-14 reveal">
          <span className="text-accent-neon text-xs uppercase tracking-[3px] font-semibold block mb-3">
            Connect With Me
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Let&apos;s Work <span className="gradient-text">Together</span>
          </h2>
          <p className="text-muted max-w-xl mx-auto text-base leading-relaxed">
            Have a project in mind or just want to say hello? Reach out anytime—I&apos;d love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch reveal" style={{ animationDelay: '0.15s' }}>
          {/* Left: Simple Clickable Contact Cards */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            <div className="flex flex-col gap-4">
              {contactLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  className="glass-panel p-5 flex items-center gap-4 group hover:-translate-y-0.5 hover:border-accent-purple/40 transition-all duration-200"
                >
                  <div className={`w-12 h-12 rounded-xl border border-glass-border flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 ${item.color}`}>
                    {item.icon}
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-xs text-muted font-medium block">{item.label}</span>
                    <span className="text-sm sm:text-base font-semibold text-text truncate block group-hover:text-accent-neon transition-colors">
                      {item.value}
                    </span>
                    <span className="text-xs text-muted/80 block">{item.hint}</span>
                  </div>
                  <ArrowUpRight size={18} className="text-muted group-hover:text-text group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                </a>
              ))}
            </div>

            <div className="glass-panel p-4 flex items-center gap-3 text-sm text-muted">
              <MapPin size={18} className="text-accent-blue shrink-0" />
              <span>Based in <strong className="text-text font-medium">Ethiopia</strong> • Open to remote &amp; onsite opportunities</span>
            </div>
          </div>

          {/* Right: Clean, Compact Form */}
          <div className="lg:col-span-7 glass-panel p-6 sm:p-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-accent-purple via-accent-neon to-accent-blue" />

            <h3 className="text-xl font-bold mb-1 text-text">Send a Message</h3>
            <p className="text-sm text-muted mb-6">Fill out the form and I&apos;ll get back to you soon.</p>

            <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
              <input type="hidden" name="_subject" value="New Portfolio Contact from Foziya" />
              <input type="hidden" name="_autoresponse" value="Thank you for reaching out! I will get back to you within 24-48 hours. - Foziya Damtew" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="name" className="text-xs text-muted font-medium ml-1">Name</label>
                  <input
                    type="text"
                    name="name"
                    id="name"
                    className="bg-black/5 dark:bg-black/30 border border-glass-border px-4 py-3 rounded-xl text-sm text-text focus:outline-none focus:ring-2 focus:ring-accent-purple/60 focus:border-transparent transition-all"
                    placeholder="Your name"
                    required
                    disabled={status === 'sending'}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email" className="text-xs text-muted font-medium ml-1">Email</label>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    className="bg-black/5 dark:bg-black/30 border border-glass-border px-4 py-3 rounded-xl text-sm text-text focus:outline-none focus:ring-2 focus:ring-accent-purple/60 focus:border-transparent transition-all"
                    placeholder="you@example.com"
                    required
                    disabled={status === 'sending'}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="message" className="text-xs text-muted font-medium ml-1">Message</label>
                <textarea
                  name="message"
                  id="message"
                  className="bg-black/5 dark:bg-black/30 border border-glass-border px-4 py-3 rounded-xl text-sm text-text focus:outline-none focus:ring-2 focus:ring-accent-purple/60 focus:border-transparent transition-all resize-y min-h-[130px]"
                  placeholder="Tell me about your project or idea..."
                  required
                  disabled={status === 'sending'}
                ></textarea>
              </div>

              <button
                type="submit"
                className="btn btn-primary w-full mt-1 !py-3.5 text-sm font-semibold flex items-center justify-center gap-2"
                disabled={status === 'sending'}
              >
                {status === 'sending' ? (
                  <>
                    <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={16} /> Send Message
                  </>
                )}
              </button>

              {status === 'success' && (
                <div className="p-3.5 bg-emerald-500/10 text-emerald-400 rounded-xl flex items-center gap-2.5 border border-emerald-500/20 text-sm font-medium">
                  <CheckCircle2 className="shrink-0" size={18} />
                  <span>Message sent! I&apos;ll get back to you within 24 hours.</span>
                </div>
              )}

              {status === 'error' && (
                <div className="p-3.5 bg-red-500/10 text-red-500 rounded-xl flex items-center gap-2.5 border border-red-500/20 text-sm font-medium">
                  <AlertCircle className="shrink-0" size={18} />
                  <span>Could not send message. Please email me directly instead.</span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
