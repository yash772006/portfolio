import React, { useState } from 'react';
import { Mail, Download, GitHub, LinkedIn, Instagram } from 'lucide-react';
import { motion } from 'framer-motion';

// Single-file React component for a premium black + gold portfolio
// Uses Tailwind CSS utility classes (Tailwind must be configured in the host app)
// - Add `scroll-smooth` to <html> or body via Tailwind (e.g. in global CSS)
// - Install dependencies: lucide-react, framer-motion
// - Replace placeholder images/links with real content

const projectsData = [
  {
    id: 1,
    title: 'E-commerce Store (Full Stack)',
    category: 'E-commerce',
    description: 'Responsive e-commerce website with payments, product admin, and optimized UX.',
    tech: ['React', 'Node.js', 'MongoDB'],
    image: '/images/project-ecom.jpg',
    live: '#',
  },
  {
    id: 2,
    title: 'Admin Dashboard',
    category: 'Dashboards',
    description: 'Data-driven admin dashboard with charts and role-based access.',
    tech: ['React', 'Chart.js', 'Node.js'],
    image: '/images/project-dashboard.jpg',
    live: '#',
  },
  {
    id: 3,
    title: 'Portfolio Website (UI/UX)',
    category: 'Websites',
    description: 'A modern portfolio with micro-interactions and pixel-perfect UI.',
    tech: ['React', 'Figma'],
    image: '/images/project-portfolio.jpg',
    live: '#',
  },
  {
    id: 4,
    title: 'Branding & Logo Suite',
    category: 'Logos',
    description: 'Logo, brand kit and social assets for a premium product brand.',
    tech: ['Illustrator', 'Photoshop'],
    image: '/images/project-brand.jpg',
    live: '#',
  },
  {
    id: 5,
    title: 'Interactive Animation',
    category: 'Animations',
    description: 'Micro-animation driven UI components and onboarding flows.',
    tech: ['CSS', 'Lottie'],
    image: '/images/project-animation.jpg',
    live: '#',
  },
];

const categories = ['All', 'Websites', 'Web Apps', 'UI/UX Designs', 'Logos', 'Posters', 'E-commerce', 'Dashboards', 'Animations'];

export default function YashPortfolio() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-black text-gray-100 antialiased">
      {/* page container */}
      <header className="sticky top-0 z-40 bg-black/60 backdrop-blur-md border-b border-black/40">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-gradient-to-br from-yellow-400 to-yellow-500 shadow-md">
              <span className="font-semibold text-black">YV</span>
            </div>
            <div>
              <div className="text-sm font-medium">Yash Valand</div>
              <div className="text-xs text-gray-300">Creative Full Stack Developer & Designer</div>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#home" className="hover:text-yellow-400 transition">Home</a>
            <a href="#about" className="hover:text-yellow-400 transition">About</a>
            <a href="#portfolio" className="hover:text-yellow-400 transition">Portfolio</a>
            <a href="#services" className="hover:text-yellow-400 transition">Services</a>
            <a href="#contact" className="hover:text-yellow-400 transition">Contact</a>
            <a href="/resume.pdf" className="ml-3 inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-yellow-700 bg-gradient-to-r from-black via-black to-black/80 hover:bg-white/5 transition text-yellow-300">
              <Download size={14} /> Resume
            </a>
          </nav>

          <div className="md:hidden">
            {/* mobile menu placeholder - keep simple for single-file */}
            <a href="#contact" className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-yellow-700 text-yellow-300">
              <Mail size={16} />
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12">
        {/* HERO */}
        <section id="home" className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-6xl font-semibold leading-tight"
            >
              Yash Valand
              <br />
              <span className="text-yellow-400">Creative Full Stack Developer & Designer</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="mt-6 max-w-xl text-gray-300"
            >
              I build modern digital experiences — websites, web applications and brand visuals — combining clean code with high-end design. I help startups and businesses launch polished products that convert.
            </motion.p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#portfolio" className="inline-flex items-center gap-3 px-5 py-3 rounded-full bg-yellow-400 text-black font-semibold shadow-lg hover:scale-[1.02] transition">
                View My Work
              </a>
              <a href="#contact" className="inline-flex items-center gap-3 px-5 py-3 rounded-full border border-yellow-700 text-yellow-300 hover:bg-white/5 transition">
                Hire Me
              </a>
            </div>

            <div className="mt-8 flex items-center gap-4 text-sm text-gray-400">
              <a href="#" aria-label="GitHub" className="inline-flex items-center gap-2 hover:text-yellow-400 transition"><GitHub size={16} /> GitHub</a>
              <a href="#" aria-label="LinkedIn" className="inline-flex items-center gap-2 hover:text-yellow-400 transition"><LinkedIn size={16} /> LinkedIn</a>
              <a href="#" aria-label="Instagram" className="inline-flex items-center gap-2 hover:text-yellow-400 transition"><Instagram size={16} /> Instagram</a>
            </div>
          </div>

          <div className="relative">
            <div className="w-full aspect-[4/5] bg-gradient-to-br from-yellow-500/10 via-black to-black rounded-2xl overflow-hidden border border-yellow-800 shadow-2xl flex items-center justify-center">
              {/* Placeholder for portrait - replace with img */}
              <div className="text-gray-500 text-center">
                <div className="text-6xl mb-2">📸</div>
                <p>Portrait Image</p>
              </div>
            </div>

            {/* subtle floating card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="absolute -bottom-6 left-6 w-64 p-4 rounded-xl bg-black/60 border border-yellow-800 shadow-lg"
            >
              <div className="text-xs text-gray-300">Available for freelance & full-time</div>
              <div className="mt-2 text-sm font-medium">Open to remote opportunities</div>
            </motion.div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="mt-20 grid md:grid-cols-3 gap-8 items-start">
          <div className="md:col-span-2">
            <h2 className="text-2xl font-semibold">About Me</h2>
            <p className="mt-4 text-gray-300 max-w-prose">
              I am a Full Stack Developer and Graphics Designer with a passion for building beautiful, fast and accessible digital products. My process combines careful product thinking, polished UI/UX, and robust backend systems. I love turning complex problems into simple, delightful experiences.
            </p>

            <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3">
              {['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'MongoDB'].map((skill) => (
                <div key={skill} className="px-3 py-2 rounded-lg bg-white/3 border border-black/40">
                  <div className="text-sm font-medium">{skill}</div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex gap-3">
              <a href="/resume.pdf" className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-yellow-700 text-yellow-300 hover:bg-white/5 transition">
                <Download size={14} /> Download Resume
              </a>
            </div>
          </div>

          <aside className="p-4 rounded-xl bg-gradient-to-b from-black/50 to-black/30 border border-yellow-900">
            <h3 className="text-sm text-gray-300">Quick Facts</h3>
            <ul className="mt-3 text-sm text-gray-200 space-y-2">
              <li><span className="font-medium">Role:</span> Full Stack Developer & Designer</li>
              <li><span className="font-medium">Location:</span> India</li>
              <li><span className="font-medium">Availability:</span> Freelance & Remote</li>
            </ul>
          </aside>
        </section>

        {/* PORTFOLIO */}
        <section id="portfolio" className="mt-20">
          <h2 className="text-2xl font-semibold">Selected Work</h2>
          <p className="mt-2 text-gray-400">Filter projects by category.</p>

          <div className="mt-6 flex flex-wrap gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm ${activeCategory === cat ? 'bg-yellow-400 text-black' : 'bg-white/5 text-gray-300'} transition`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p) => (
              <motion.article
                key={p.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="rounded-xl overflow-hidden border border-black/40 bg-gradient-to-br from-black/30 to-black/10"
              >
                <div className="h-44 bg-gray-800/30 flex items-center justify-center">
                  <div className="text-gray-500 text-center">
                    <div className="text-4xl mb-2">🖼️</div>
                    <p className="text-sm">Project Image</p>
                  </div>
                </div>
                <div className="p-4">
                  <div className="text-sm text-yellow-300 font-semibold">{p.category}</div>
                  <h3 className="mt-2 font-medium text-lg">{p.title}</h3>
                  <p className="mt-2 text-sm text-gray-300">{p.description}</p>

                  <div className="mt-3 flex flex-wrap gap-2 text-xs text-gray-400">
                    {p.tech.map((t) => (
                      <span key={t} className="px-2 py-1 rounded bg-white/3">{t}</span>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center gap-3">
                    <a href={p.live} className="text-sm inline-flex items-center gap-2 rounded-md px-3 py-2 bg-white/5 hover:bg-white/7 transition">View Project</a>
                    <a href="#contact" className="text-sm inline-flex items-center gap-2 rounded-md px-3 py-2 border border-yellow-700 text-yellow-300 hover:bg-white/5 transition">Hire Me</a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="mt-20">
          <h2 className="text-2xl font-semibold">Services</h2>
          <p className="mt-2 text-gray-400">What I offer to help your product grow.</p>

          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Full Stack Website Development', desc: 'End-to-end websites with clean architecture and reliable deployment.' },
              { title: 'Frontend UI Development', desc: 'Pixel-perfect React UIs, animations and performance optimisation.' },
              { title: 'Custom Web Applications', desc: 'Bespoke web apps tailored to your product goals.' },
              { title: 'UI/UX Prototyping', desc: 'Wireframes, interactive prototypes and user testing.' },
              { title: 'Branding & Logo Design', desc: 'Premium logos, brand systems and identity assets.' },
              { title: 'E-commerce Development', desc: 'Stores with payment integration and admin strategies.' },
            ].map((s) => (
              <motion.div key={s.title} whileHover={{ y: -6 }} className="p-6 rounded-2xl border border-black/40 bg-gradient-to-br from-black/20 to-black/10">
                <div className="w-12 h-12 rounded-lg bg-yellow-900/20 flex items-center justify-center text-yellow-300 font-semibold">★</div>
                <h4 className="mt-4 font-medium">{s.title}</h4>
                <p className="mt-2 text-sm text-gray-300">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="mt-20 mb-20 grid md:grid-cols-2 gap-8 items-start">
          <div>
            <h2 className="text-2xl font-semibold">Get in touch</h2>
            <p className="mt-2 text-gray-400">Interested in working together? Fill the form or reach out via email.</p>

            <form className="mt-6 grid gap-3">
              <input type="text" name="name" placeholder="Your name" className="w-full px-4 py-3 rounded-lg bg-white/5 border border-black/40 text-gray-100" />
              <input type="email" name="email" placeholder="Your email" className="w-full px-4 py-3 rounded-lg bg-white/5 border border-black/40 text-gray-100" />
              <textarea name="message" rows={6} placeholder="Message" className="w-full px-4 py-3 rounded-lg bg-white/5 border border-black/40 text-gray-100"></textarea>
              <div className="flex items-center gap-3">
                <button type="button" className="inline-flex items-center gap-3 px-5 py-3 rounded-full bg-yellow-400 text-black font-semibold hover:scale-[1.02] transition">Send Message</button>
                <a href="mailto:your.email@example.com" className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-yellow-700 text-yellow-300 hover:bg-white/5 transition">Email <Mail size={14} /></a>
              </div>
            </form>
          </div>

          <aside className="p-6 rounded-2xl bg-gradient-to-b from-black/50 to-black/30 border border-yellow-900">
            <h3 className="text-sm text-gray-300">Contact Info</h3>
            <div className="mt-4 text-gray-200 space-y-3">
              <div><span className="font-medium">Email:</span> your.email@example.com</div>
              <div><span className="font-medium">Phone:</span> +91 99999 99999 (optional)</div>
              <div><span className="font-medium">Location:</span> India</div>
            </div>

            <div className="mt-6 flex items-center gap-3">
              <a href="#" className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-yellow-700 text-yellow-300 hover:bg-white/5 transition">GitHub</a>
              <a href="#" className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-yellow-700 text-yellow-300 hover:bg-white/5 transition">LinkedIn</a>
            </div>
          </aside>
        </section>
      </main>

      <footer className="border-t border-black/40 bg-black/80">
        <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-sm text-gray-400">
          <div>© {new Date().getFullYear()} Yash Valand. All rights reserved.</div>
          <div className="flex items-center gap-3">
            <a href="#" className="hover:text-yellow-400 transition">Privacy</a>
            <a href="#" className="hover:text-yellow-400 transition">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
