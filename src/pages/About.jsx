import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Sparkles,
  Heart,
  BookOpen,
  Coffee,
  Globe,
  Award,
  Figma,
  Pen,
  Layers,
  Code,
  Palette,
  Users,
  Zap,
  MapPin,
  Calendar,
  Music,
  Camera
} from 'lucide-react';

const skills = [
  { name: 'Figma', level: 97, icon: Figma },
  { name: 'UI Design', level: 95, icon: Palette },
  { name: 'UX Research', level: 90, icon: Users },
  { name: 'Prototyping', level: 92, icon: Layers },
  { name: 'Design Systems', level: 88, icon: Code },
  { name: 'Illustration', level: 78, icon: Pen }
];

const experience = [
  {
    period: '2022 — Present',
    role: 'Lead UI/UX Designer',
    company: 'Freelance / Independent',
    description: 'Working directly with startups and mid-size companies across fintech, healthtech, and e-commerce. Leading end-to-end design processes from discovery workshops to developer handoff.'
  },
  {
    period: '2019 — 2022',
    role: 'Senior Product Designer',
    company: 'Digital Starter, Tbilisi',
    description: 'Led product design for a digital agency serving Georgian and European clients. Managed a team of 3 designers and established design processes that reduced project turnaround by 30%.'
  },
  {
    period: '2017 — 2019',
    role: 'UI/UX Designer',
    company: 'CreativeHub, Tbilisi',
    description: 'Designed interfaces for mobile apps and web platforms. Worked closely with developers and stakeholders to ship products that balanced business goals with user needs.'
  },
  {
    period: '2016 — 2017',
    role: 'Junior Designer',
    company: 'PixelCraft Studio',
    description: 'Started my design career creating visual assets, social media content, and landing pages. Learned the fundamentals of design thinking and user-centered design.'
  }
];

const awards = [
  { title: 'Awwwards Honorable Mention', project: 'Mzera Banking App', year: '2024' },
  { title: 'CSS Design Awards — Best UI', project: 'Sakhli Platform', year: '2024' },
  { title: 'Georgian Design Awards — Gold', project: 'Natvris Wellness', year: '2023' },
  { title: 'Dribbble Featured Shot', project: 'TechVault Rebrand', year: '2023' }
];

const interests = [
  { icon: Camera, label: 'Photography' },
  { icon: Music, label: 'Jazz & Lo-fi' },
  { icon: BookOpen, label: 'Design Books' },
  { icon: Coffee, label: 'Specialty Coffee' },
  { icon: Globe, label: 'Travel' },
  { icon: Heart, label: 'Volunteering' }
];

function About() {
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
          <div className="absolute top-1/3 left-1/3 w-80 h-80 bg-violet-500/8 rounded-full blur-3xl" />
          <div className="absolute top-1/4 right-1/4 w-72 h-72 bg-rose-500/6 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.6 }}
                className="mb-4"
              >
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-violet-500/10 border border-violet-500/20 rounded-full text-violet-400 text-sm font-medium">
                  <Sparkles size={14} />
                  About Me
                </span>
              </motion.div>

              <motion.h1
                className="text-4xl md:text-6xl font-black tracking-tighter text-white mb-6"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                Hi, I'm{' '}
                <span className="bg-gradient-to-r from-violet-400 via-rose-400 to-amber-400 bg-clip-text text-transparent">
                  Nika
                </span>
              </motion.h1>

              <motion.div
                className="space-y-4 text-white/50 leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                <p className="text-lg">
                  I'm a UI/UX designer based in Tbilisi, Georgia, with 8 years of experience crafting digital products that people love to use. My approach centers on empathy — understanding the humans behind the screens.
                </p>
                <p>
                  I believe that beautiful design and functional design aren't opposites. The best interfaces feel effortless precisely because every detail has been considered — from the rhythm of a scrolling feed to the micro-animation on a button press.
                </p>
                <p>
                  When I'm not pushing pixels in Figma, you'll find me photographing the streets of Tbilisi, sipping specialty coffee at Prospero's Books, or listening to jazz records at home with my cat, Bagrati.
                </p>
              </motion.div>

              <motion.div
                className="flex flex-wrap gap-3 mt-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
              >
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/5 border border-white/10 rounded-full text-white/40 text-sm">
                  <MapPin size={14} /> Tbilisi, Georgia
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/5 border border-white/10 rounded-full text-white/40 text-sm">
                  <Calendar size={14} /> 8 Years Experience
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/5 border border-white/10 rounded-full text-white/40 text-sm">
                  <Zap size={14} /> Open to Projects
                </span>
              </motion.div>
            </div>

            <motion.div
              className="relative"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.7 }}
            >
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-violet-500/20 via-rose-500/10 to-amber-500/20" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.08)_0%,transparent_70%)]" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-32 h-32 bg-gradient-to-br from-violet-400 to-rose-400 rounded-full mx-auto mb-6 flex items-center justify-center text-5xl font-black text-white">
                      N
                    </div>
                    <p className="text-white/40 text-sm font-medium">UI/UX Designer</p>
                  </div>
                </div>
                <div className="absolute inset-0 border border-white/5 rounded-3xl" />
              </div>

              <motion.div
                className="absolute -bottom-4 -left-4 bg-white/[0.05] backdrop-blur-2xl border border-white/10 rounded-2xl p-4 shadow-xl"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7, duration: 0.5 }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-violet-500/20 rounded-xl flex items-center justify-center">
                    <Award size={20} className="text-violet-400" />
                  </div>
                  <div>
                    <div className="text-white text-sm font-semibold">12 Awards</div>
                    <div className="text-white/30 text-xs">Design & innovation</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="absolute -top-4 -right-4 bg-white/[0.05] backdrop-blur-2xl border border-white/10 rounded-2xl p-4 shadow-xl"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8, duration: 0.5 }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-rose-500/20 rounded-xl flex items-center justify-center">
                    <Heart size={20} className="text-rose-400" />
                  </div>
                  <div>
                    <div className="text-white text-sm font-semibold">60+ Projects</div>
                    <div className="text-white/30 text-xs">Delivered with care</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-4">
            Skills & <span className="bg-gradient-to-r from-violet-400 via-rose-400 to-amber-400 bg-clip-text text-transparent">Tools</span>
          </h2>
          <p className="text-white/40 max-w-xl leading-relaxed">
            My core toolkit — refined over years of hands-on product design work.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              className="bg-white/[0.03] backdrop-blur-xl border border-white/5 rounded-2xl p-6 hover:border-violet-500/20 hover:bg-white/[0.05] transition-all duration-500 group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              whileHover={{ y: -4 }}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-violet-500/10 rounded-xl flex items-center justify-center group-hover:bg-violet-500/20 transition-colors">
                    <skill.icon size={20} className="text-violet-400" />
                  </div>
                  <span className="font-semibold text-white">{skill.name}</span>
                </div>
                <span className="text-violet-400 text-sm font-bold">{skill.level}%</span>
              </div>
              <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-violet-500 to-rose-500 rounded-full"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.08, duration: 1, ease: 'easeOut' }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-4">
            Work <span className="bg-gradient-to-r from-violet-400 via-rose-400 to-amber-400 bg-clip-text text-transparent">Experience</span>
          </h2>
          <p className="text-white/40 max-w-xl leading-relaxed">
            My professional journey through the world of product design.
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-[19px] top-0 bottom-0 w-px bg-white/5 hidden md:block" />

          <div className="space-y-8">
            {experience.map((exp, i) => (
              <motion.div
                key={i}
                className="relative flex gap-6 md:gap-10"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
              >
                <div className="hidden md:flex flex-col items-center pt-2">
                  <div className="w-10 h-10 bg-violet-500/10 border border-violet-500/20 rounded-full flex items-center justify-center z-10">
                    <div className="w-3 h-3 bg-violet-400 rounded-full" />
                  </div>
                </div>

                <div className="flex-1 bg-white/[0.03] backdrop-blur-xl border border-white/5 rounded-2xl p-6 md:p-8 hover:border-violet-500/15 hover:bg-white/[0.05] transition-all duration-500 group">
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span className="text-violet-400 text-sm font-medium">{exp.period}</span>
                    <span className="text-white/10">·</span>
                    <span className="text-white/30 text-sm">{exp.company}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{exp.role}</h3>
                  <p className="text-white/40 leading-relaxed">{exp.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-4">
            Recognition & <span className="bg-gradient-to-r from-violet-400 via-rose-400 to-amber-400 bg-clip-text text-transparent">Awards</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {awards.map((award, i) => (
            <motion.div
              key={i}
              className="bg-white/[0.03] backdrop-blur-xl border border-white/5 rounded-2xl p-6 hover:border-amber-500/20 hover:bg-white/[0.05] transition-all duration-500 group flex items-start gap-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -4 }}
            >
              <div className="w-12 h-12 bg-amber-500/10 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-amber-500/20 transition-colors">
                <Award size={24} className="text-amber-400" />
              </div>
              <div>
                <div className="text-amber-400/60 text-xs font-medium mb-1">{award.year}</div>
                <h4 className="text-white font-semibold mb-1">{award.title}</h4>
                <p className="text-white/30 text-sm">{award.project}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-4">
            Beyond <span className="bg-gradient-to-r from-violet-400 via-rose-400 to-amber-400 bg-clip-text text-transparent">Design</span>
          </h2>
          <p className="text-white/40 max-w-xl leading-relaxed">
            The things that keep me inspired and fuel my creative energy.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          {interests.map((interest, i) => (
            <motion.div
              key={interest.label}
              className="bg-white/[0.03] backdrop-blur-xl border border-white/5 rounded-2xl p-5 text-center hover:border-violet-500/20 hover:bg-white/[0.05] transition-all duration-500 group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              whileHover={{ y: -4 }}
            >
              <div className="w-10 h-10 bg-violet-500/10 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:bg-violet-500/20 transition-colors">
                <interest.icon size={20} className="text-violet-400" />
              </div>
              <span className="text-white/40 text-sm font-medium">{interest.label}</span>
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
              Let's work <span className="bg-gradient-to-r from-violet-400 via-rose-400 to-amber-400 bg-clip-text text-transparent">together</span>
            </h2>
            <p className="text-lg text-white/40 max-w-xl mx-auto mb-8 leading-relaxed">
              Whether you have a clear project brief or just an idea — I'd love to hear about it.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-violet-500 to-rose-500 rounded-2xl font-semibold text-white text-lg hover:opacity-90 hover:scale-105 active:scale-95 transition-all duration-200 shadow-xl shadow-violet-500/25"
            >
              Get in Touch <ArrowRight size={20} />
            </Link>
          </div>
        </motion.div>
      </section>
    </motion.div>
  );
}

export default About;