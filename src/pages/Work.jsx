import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Filter,
  Sparkles,
  Smartphone,
  Globe,
  Palette,
  LayoutGrid
} from 'lucide-react';

const categories = ['All', 'Mobile App', 'Web App', 'Brand Identity', 'Dashboard'];

const projects = [
  {
    title: 'Mzera — Banking Reimagined',
    category: 'Mobile App',
    year: '2024',
    description: 'Redesigned the core mobile banking experience for 180,000+ users. Simplified complex financial workflows into intuitive, gesture-driven interactions with a warm color palette that made banking feel approachable.',
    tags: ['Fintech', 'iOS', 'Android'],
    gradient: 'from-violet-500/20 to-rose-500/20',
    metrics: 'Engagement +47%'
  },
  {
    title: 'Sakhli — Property Search Platform',
    category: 'Web App',
    year: '2024',
    description: 'Designed a map-first real estate platform for the Georgian market. Introduced neighborhood insights, virtual tour integration, and a comparison tool that reduced the average property search journey from weeks to days.',
    tags: ['PropTech', 'Responsive', 'Maps'],
    gradient: 'from-rose-500/20 to-amber-500/20',
    metrics: 'Search time -67%'
  },
  {
    title: 'Natvris — Wellness Tracker',
    category: 'Mobile App',
    year: '2023',
    description: 'Created a calming health and wellness application with personalized tracking dashboards, mood journals, and guided meditation flows. The soft, nature-inspired UI became a key differentiator in a crowded market.',
    tags: ['HealthTech', 'iOS', 'Wearable'],
    gradient: 'from-emerald-500/20 to-violet-500/20',
    metrics: 'DAU +62%'
  },
  {
    title: 'TechVault — SaaS Rebrand',
    category: 'Brand Identity',
    year: '2023',
    description: 'Complete visual identity overhaul for a B2B SaaS company. Developed a modern logo, comprehensive brand guidelines, marketing materials, and a design language that positioned them as approachable industry leaders.',
    tags: ['Branding', 'Strategy', 'Guidelines'],
    gradient: 'from-amber-500/20 to-rose-500/20',
    metrics: 'Demo requests +55%'
  },
  {
    title: 'EduSpace — Learning Dashboard',
    category: 'Dashboard',
    year: '2023',
    description: 'Designed a comprehensive learning management dashboard for educators and students. Complex data visualization, progress tracking, and assignment management made simple through card-based layouts and clear hierarchy.',
    tags: ['EdTech', 'Data Viz', 'SaaS'],
    gradient: 'from-blue-500/20 to-violet-500/20',
    metrics: 'User drop-off -50%'
  },
  {
    title: 'CloudSync — Admin Panel',
    category: 'Dashboard',
    year: '2023',
    description: 'Streamlined a complex cloud infrastructure management tool. Transformed 40+ admin screens into a cohesive system with real-time monitoring widgets, alert management, and a dark-mode-first approach.',
    tags: ['Cloud', 'Enterprise', 'Design System'],
    gradient: 'from-violet-500/20 to-blue-500/20',
    metrics: 'Task completion +34%'
  },
  {
    title: 'Dila — Food Delivery',
    category: 'Mobile App',
    year: '2022',
    description: 'Designed the full user experience for a Georgian food delivery app. Restaurant discovery, real-time order tracking, and a playful illustration system that celebrates local cuisine and culture.',
    tags: ['FoodTech', 'iOS', 'Illustration'],
    gradient: 'from-orange-500/20 to-rose-500/20',
    metrics: 'Orders +83%'
  },
  {
    title: 'Artisan — E-Commerce',
    category: 'Web App',
    year: '2022',
    description: 'Built a premium e-commerce experience for handcrafted Georgian goods. High-fidelity product pages, maker stories, and a checkout flow optimized for both local and international shoppers.',
    tags: ['E-Commerce', 'Shopify', 'Cultural'],
    gradient: 'from-rose-500/20 to-violet-500/20',
    metrics: 'Conversion +41%'
  }
];

function Work() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter((p) => p.category === activeFilter);

  const categoryIcons = {
    'All': LayoutGrid,
    'Mobile App': Smartphone,
    'Web App': Globe,
    'Brand Identity': Palette,
    'Dashboard': Filter
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-[#080808]"
    >
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-violet-500/8 rounded-full blur-3xl" />
          <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-rose-500/8 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="mb-4"
          >
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-violet-500/10 border border-violet-500/20 rounded-full text-violet-400 text-sm font-medium">
              <Sparkles size={14} />
              Case Studies
            </span>
          </motion.div>

          <motion.h1
            className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter text-white mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            Selected <span className="bg-gradient-to-r from-violet-400 via-rose-400 to-amber-400 bg-clip-text text-transparent">Work</span>
          </motion.h1>

          <motion.p
            className="text-lg text-white/40 max-w-2xl leading-relaxed mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            A curated collection of projects where thoughtful design met real business challenges. Each case study represents a story of research, iteration, and measurable impact.
          </motion.p>

          <motion.div
            className="flex flex-wrap gap-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            {categories.map((cat) => {
              const Icon = categoryIcons[cat];
              return (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                    activeFilter === cat
                      ? 'bg-violet-500/20 border border-violet-500/30 text-violet-300'
                      : 'bg-white/5 border border-white/10 text-white/40 hover:text-white hover:bg-white/10 hover:border-white/20'
                  }`}
                >
                  <Icon size={14} />
                  {cat}
                </button>
              );
            })}
          </motion.div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            className="grid grid-cols-1 lg:grid-cols-2 gap-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {filteredProjects.map((project, i) => (
              <motion.div
                key={project.title}
                className="group bg-white/[0.03] backdrop-blur-xl border border-white/5 rounded-3xl overflow-hidden hover:border-violet-500/20 hover:bg-white/[0.05] transition-all duration-500 cursor-pointer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -6 }}
              >
                <div className={`h-56 md:h-64 bg-gradient-to-br ${project.gradient} relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.04)_0%,transparent_70%)]" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-4/5 h-4/5 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-sm flex items-center justify-center group-hover:scale-105 transition-transform duration-700">
                      <span className="text-white/15 text-xl font-bold tracking-tight">{project.title.split('—')[0].trim()}</span>
                    </div>
                  </div>
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-black/30 backdrop-blur-md rounded-full text-white/60 text-xs font-medium">
                      {project.year}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4">
                    <span className="px-3 py-1 bg-violet-500/20 backdrop-blur-md border border-violet-500/20 rounded-full text-violet-300 text-xs font-semibold">
                      {project.metrics}
                    </span>
                  </div>
                </div>

                <div className="p-6 md:p-8">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-white/30 text-sm font-medium">{project.category}</span>
                    <ArrowUpRight size={18} className="text-white/20 group-hover:text-violet-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-violet-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-white/40 text-sm leading-relaxed mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 bg-white/5 border border-white/10 rounded-lg text-white/30 text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {filteredProjects.length === 0 && (
          <div className="text-center py-20">
            <p className="text-white/30 text-lg">No projects found in this category yet.</p>
          </div>
        )}
      </section>
    </motion.div>
  );
}

export default Work;