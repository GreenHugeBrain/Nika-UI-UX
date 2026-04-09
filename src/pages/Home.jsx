import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Star,
  Palette,
  Layout,
  Layers,
  Users,
  Figma,
  MonitorSmartphone,
  Lightbulb,
  MousePointerClick,
  ArrowUpRight,
  Quote,
  Sparkles
} from 'lucide-react';

const stats = [
  { number: '60+', label: 'Projects Delivered', description: 'Across SaaS, fintech, and healthcare' },
  { number: '8', label: 'Years Experience', description: 'Designing digital products' },
  { number: '35+', label: 'Happy Clients', description: 'Startups to enterprises' },
  { number: '12', label: 'Awards Won', description: 'Design & innovation' }
];

const featuredProjects = [
  {
    title: 'Mzera — Banking Reimagined',
    category: 'Fintech · Mobile App',
    description: 'A complete redesign of a Georgian digital bank, boosting user engagement by 47% through simplified onboarding and warm visual language.',
    color: 'from-violet-500/20 to-rose-500/20',
    accent: 'violet'
  },
  {
    title: 'Sakhli — Real Estate Platform',
    category: 'PropTech · Web App',
    description: 'Designed an intuitive property search experience with map-first navigation, reducing average search time from 12 minutes to under 4.',
    color: 'from-rose-500/20 to-amber-500/20',
    accent: 'rose'
  },
  {
    title: 'Natvris — Health & Wellness',
    category: 'HealthTech · Mobile App',
    description: 'Created a calming wellness tracking app with personalized dashboards. The soft UI approach increased daily active users by 62% post-launch.',
    color: 'from-amber-500/20 to-violet-500/20',
    accent: 'amber'
  }
];

const services = [
  {
    icon: Palette,
    title: 'UI Design',
    description: 'Pixel-perfect interfaces that blend aesthetics with function. Every color, shadow, and spacing decision is deliberate.',
    span: 'md:col-span-2'
  },
  {
    icon: Users,
    title: 'UX Research',
    description: 'User interviews, journey mapping, and usability testing to ground every design decision in real human behavior.',
    span: 'md:col-span-1'
  },
  {
    icon: Layers,
    title: 'Design Systems',
    description: 'Scalable component libraries and tokens that keep your product consistent as your team and codebase grow.',
    span: 'md:col-span-1'
  },
  {
    icon: MonitorSmartphone,
    title: 'Responsive Design',
    description: 'Seamless experiences from mobile to ultrawide. I design for how people actually use their devices in daily life.',
    span: 'md:col-span-2'
  },
  {
    icon: Lightbulb,
    title: 'Brand Identity',
    description: 'Translating your brand values into a cohesive visual language — from logo concepts to full style guides.',
    span: 'md:col-span-1'
  },
  {
    icon: MousePointerClick,
    title: 'Prototyping',
    description: 'Interactive Figma prototypes that let you feel the product before a single line of code is written.',
    span: 'md:col-span-1'
  },
  {
    icon: Layout,
    title: 'Product Strategy',
    description: 'Helping startups define their MVP scope and design roadmap to ship faster and learn from real users.',
    span: 'md:col-span-1'
  }
];

const testimonials = [
  {
    quote: 'Nika transformed our entire product experience. Users now describe our banking app as "warm and intuitive" — words we never heard before the redesign.',
    name: 'Lasha Kvirikashvili',
    role: 'CEO, Mzera Finance',
    company: 'Mzera'
  },
  {
    quote: 'Working with Nika felt like a true partnership. She deeply understood our users and delivered designs that actually moved our metrics. Conversion went up 38%.',
    name: 'Sophie Andreeva',
    role: 'Product Lead, Sakhli',
    company: 'Sakhli'
  },
  {
    quote: 'The attention to detail is remarkable. Every micro-interaction, every hover state — Nika thinks about things most designers overlook. Our design system is now the backbone of our engineering velocity.',
    name: 'David Tsereteli',
    role: 'CTO, Natvris Health',
    company: 'Natvris'
  },
  {
    quote: 'Nika helped us rebrand from scratch. The new visual identity resonated immediately with our target market — we saw a 55% increase in demo requests within the first month.',
    name: 'Ana Chkheidze',
    role: 'Marketing Director, TechVault',
    company: 'TechVault'
  },
  {
    quote: 'Her UX research process uncovered pain points our team had been blind to for years. The redesigned onboarding flow cut user drop-off by half.',
    name: 'Giorgi Lomidze',
    role: 'Founder, EduSpace',
    company: 'EduSpace'
  },
  {
    quote: 'Professional, creative, and incredibly easy to collaborate with. Nika delivered a complex dashboard design ahead of schedule without compromising quality.',
    name: 'Mariam Gabashvili',
    role: 'Product Manager, CloudSync',
    company: 'CloudSync'
  }
];

function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#080808]">
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-500/12 rounded-full blur-3xl"
            animate={{ x: [0, 30, 0], y: [0, -20, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-rose-500/10 rounded-full blur-3xl"
            animate={{ x: [0, -30, 0], y: [0, 20, 0], scale: [1, 1.15, 1] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-amber-500/8 rounded-full blur-3xl"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(167,139,250,0.06)_0%,transparent_70%)]" />
        </div>

        <motion.div
          className="relative z-10 text-center px-4 max-w-5xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mb-8"
          >
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-violet-500/10 border border-violet-500/20 rounded-full text-violet-400 text-sm font-medium">
              <Sparkles size={14} />
              UI/UX Designer — Tbilisi, Georgia
            </span>
          </motion.div>

          <motion.h1
            className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-white mb-6 leading-[0.9]"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            Designing with{' '}
            <span className="bg-gradient-to-r from-violet-400 via-rose-400 to-amber-400 bg-clip-text text-transparent">
              warmth
            </span>
            <br />& intention
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto mb-10 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            I help startups and businesses create digital products that people genuinely enjoy using — through research-driven UX and thoughtful, detail-oriented UI.
          </motion.p>

          <motion.div
            className="flex flex-wrap gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <Link
              to="/work"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-violet-500 to-rose-500 rounded-2xl font-semibold text-white text-lg hover:opacity-90 hover:scale-105 active:scale-95 transition-all duration-200 shadow-xl shadow-violet-500/25"
            >
              View My Work <ArrowRight size={20} />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl font-semibold text-white text-lg hover:bg-white/10 hover:border-white/20 transition-all duration-200"
            >
              Get in Touch
            </Link>
          </motion.div>

          <motion.div
            className="mt-16 flex items-center justify-center gap-2 text-white/30 text-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
          >
            <div className="flex -space-x-2">
              {['L', 'S', 'D', 'A'].map((initial, i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500/60 to-rose-500/60 border-2 border-[#080808] flex items-center justify-center text-white text-xs font-bold"
                >
                  {initial}
                </div>
              ))}
            </div>
            <span>Trusted by 35+ clients worldwide</span>
          </motion.div>
        </motion.div>

        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 8, 0] }}
          transition={{ delay: 1, duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center p-1.5">
            <div className="w-1.5 h-3 bg-white/40 rounded-full" />
          </div>
        </motion.div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              className="bg-white/[0.03] backdrop-blur-xl border border-white/5 rounded-2xl p-6 md:p-8 text-center hover:border-violet-500/20 hover:bg-white/[0.05] transition-all duration-500 group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4 }}
            >
              <div className="text-3xl md:text-4xl font-black bg-gradient-to-r from-violet-400 via-rose-400 to-amber-400 bg-clip-text text-transparent mb-2">
                {stat.number}
              </div>
              <div className="text-white text-sm font-semibold mb-1">{stat.label}</div>
              <div className="text-white/30 text-xs">{stat.description}</div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-violet-500/10 border border-violet-500/20 rounded-full text-violet-400 text-sm font-medium mb-4">
            What I Do
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">
            Services & <span className="bg-gradient-to-r from-violet-400 via-rose-400 to-amber-400 bg-clip-text text-transparent">Expertise</span>
          </h2>
          <p className="text-lg text-white/40 max-w-2xl mx-auto leading-relaxed">
            From initial research to polished pixels, I handle every phase of the design process with care and precision.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {services.map((service, i) => (
            <motion.div
              key={i}
              className={`${service.span} bg-white/[0.03] backdrop-blur-xl border border-white/5 rounded-3xl p-8 hover:border-violet-500/20 hover:bg-white/[0.05] transition-all duration-500 group`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              whileHover={{ y: -4 }}
            >
              <div className="w-14 h-14 bg-violet-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-violet-500/20 transition-colors duration-300">
                <service.icon size={28} className="text-violet-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
              <p className="text-white/40 leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <motion.div
          className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-rose-500/10 border border-rose-500/20 rounded-full text-rose-400 text-sm font-medium mb-4">
              Selected Work
            </span>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
              Featured <span className="bg-gradient-to-r from-violet-400 via-rose-400 to-amber-400 bg-clip-text text-transparent">Projects</span>
            </h2>
          </div>
          <Link
            to="/work"
            className="inline-flex items-center gap-2 text-white/50 hover:text-white text-sm font-medium transition-colors group"
          >
            View all projects
            <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </motion.div>

        <div className="space-y-6">
          {featuredProjects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link to="/work" className="block group">
                <div className="bg-white/[0.03] backdrop-blur-xl border border-white/5 rounded-3xl overflow-hidden hover:border-violet-500/20 hover:bg-white/[0.05] transition-all duration-500">
                  <div className={`h-64 md:h-80 bg-gradient-to-br ${project.color} relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.05)_0%,transparent_70%)]" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-3/4 h-3/4 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-sm flex items-center justify-center group-hover:scale-105 transition-transform duration-700">
                        <span className="text-white/20 text-lg font-medium">{project.title.split('—')[0].trim()}</span>
                      </div>
                    </div>
                  </div>
                  <div className="p-8">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-white/30 text-sm font-medium">{project.category}</span>
                      <ArrowUpRight size={18} className="text-white/20 group-hover:text-violet-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-violet-300 transition-colors">{project.title}</h3>
                    <p className="text-white/40 leading-relaxed max-w-2xl">{project.description}</p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-500/10 border border-amber-500/20 rounded-full text-amber-400 text-sm font-medium mb-4">
            <Quote size={14} />
            Testimonials
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">
            What Clients <span className="bg-gradient-to-r from-violet-400 via-rose-400 to-amber-400 bg-clip-text text-transparent">Say</span>
          </h2>
          <p className="text-lg text-white/40 max-w-2xl mx-auto leading-relaxed">
            Real feedback from people I've had the pleasure of collaborating with on meaningful projects.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              className="bg-white/[0.03] backdrop-blur-xl border border-white/5 rounded-2xl p-6 hover:border-violet-500/15 hover:bg-white/[0.05] transition-all duration-500"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -4 }}
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} size={14} className="fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-white/50 mb-6 leading-relaxed text-sm italic">"{t.quote}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-rose-500 flex items-center justify-center text-white font-bold text-sm">
                  {t.name[0]}
                </div>
                <div>
                  <div className="font-semibold text-white text-sm">{t.name}</div>
                  <div className="text-white/30 text-xs">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <motion.div
          className="relative bg-white/[0.03] backdrop-blur-xl border border-white/5 rounded-3xl overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-1/4 w-64 h-64 bg-violet-500/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-rose-500/10 rounded-full blur-3xl" />
          </div>
          <div className="relative p-8 md:p-16 text-center">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">
              Have a project in <span className="bg-gradient-to-r from-violet-400 via-rose-400 to-amber-400 bg-clip-text text-transparent">mind?</span>
            </h2>
            <p className="text-lg text-white/40 max-w-xl mx-auto mb-8 leading-relaxed">
              I'm always excited to collaborate on projects that make a real difference. Let's create something beautiful together.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-violet-500 to-rose-500 rounded-2xl font-semibold text-white text-lg hover:opacity-90 hover:scale-105 active:scale-95 transition-all duration-200 shadow-xl shadow-violet-500/25"
              >
                Start a Conversation <ArrowRight size={20} />
              </Link>
              <a
                href="mailto:hi@nika.design"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl font-semibold text-white text-lg hover:bg-white/10 hover:border-white/20 transition-all duration-200"
              >
                hi@nika.design
              </a>
            </div>
          </div>
        </motion.div>
      </section>
    </motion.div>
  );
}

export default Home;