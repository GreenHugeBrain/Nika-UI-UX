import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Mail,
  Send,
  MapPin,
  Clock,
  MessageCircle,
  CheckCircle,
  ArrowUpRight,
  Dribbble,
  Twitter,
  Linkedin,
  Instagram,
  User,
  Briefcase,
  FileText
} from 'lucide-react';

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'hi@nika.design',
    href: 'mailto:hi@nika.design',
    description: 'Best way to reach me'
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Tbilisi, Georgia',
    href: null,
    description: 'Available for remote work globally'
  },
  {
    icon: Clock,
    label: 'Response Time',
    value: 'Within 24 hours',
    href: null,
    description: 'Usually much faster'
  },
  {
    icon: MessageCircle,
    label: 'Availability',
    value: 'Open to Projects',
    href: null,
    description: 'Taking bookings for Q1 2025'
  }
];

const socials = [
  { icon: Dribbble, label: 'Dribbble', handle: '@nikadesign' },
  { icon: Twitter, label: 'Twitter', handle: '@nika_uiux' },
  { icon: Linkedin, label: 'LinkedIn', handle: 'Nika Gogoladze' },
  { icon: Instagram, label: 'Instagram', handle: '@nika.design' }
];

const projectTypes = [
  'UI Design',
  'UX Research',
  'Full Product Design',
  'Design System',
  'Brand Identity',
  'Consultation',
  'Other'
];

function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    company: '',
    projectType: '',
    budget: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1500);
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
          <div className="absolute top-1/4 right-1/3 w-72 h-72 bg-rose-500/6 rounded-full blur-3xl" />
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
              Let's Connect
            </span>
          </motion.div>

          <motion.h1
            className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter text-white mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            Start a <span className="bg-gradient-to-r from-violet-400 via-rose-400 to-amber-400 bg-clip-text text-transparent">Conversation</span>
          </motion.h1>

          <motion.p
            className="text-lg text-white/40 max-w-2xl leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            Have a project in mind, a question about my process, or just want to say hello? I'd love to hear from you. Every great collaboration starts with a simple conversation.
          </motion.p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-3">
            <motion.div
              className="bg-white/[0.03] backdrop-blur-xl border border-white/5 rounded-3xl p-6 md:p-10"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              {isSubmitted ? (
                <motion.div
                  className="text-center py-16"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="w-20 h-20 bg-emerald-500/10 border border-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle size={40} className="text-emerald-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">Message Sent Successfully!</h3>
                  <p className="text-white/40 max-w-md mx-auto leading-relaxed mb-8">
                    Thank you for reaching out! I typically respond within 24 hours. In the meantime, feel free to check out my latest work.
                  </p>
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormState({ name: '', email: '', company: '', projectType: '', budget: '', message: '' });
                    }}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl font-semibold text-white hover:bg-white/20 transition-all duration-200"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-white/60 text-sm font-medium mb-2">
                        <span className="flex items-center gap-1.5">
                          <User size={14} className="text-violet-400" />
                          Your Name
                        </span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formState.name}
                        onChange={handleChange}
                        placeholder="Ana Kalandadze"
                        className="w-full px-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:outline-none focus:border-violet-500/50 focus:bg-white/[0.07] focus:ring-1 focus:ring-violet-500/30 transition-all duration-300 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-white/60 text-sm font-medium mb-2">
                        <span className="flex items-center gap-1.5">
                          <Mail size={14} className="text-violet-400" />
                          Email Address
                        </span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formState.email}
                        onChange={handleChange}
                        placeholder="ana@company.com"
                        className="w-full px-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:outline-none focus:border-violet-500/50 focus:bg-white/[0.07] focus:ring-1 focus:ring-violet-500/30 transition-all duration-300 text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-white/60 text-sm font-medium mb-2">
                      <span className="flex items-center gap-1.5">
                        <Briefcase size={14} className="text-violet-400" />
                        Company / Organization
                      </span>
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formState.company}
                      onChange={handleChange}
                      placeholder="Your company name (optional)"
                      className="w-full px-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:outline-none focus:border-violet-500/50 focus:bg-white/[0.07] focus:ring-1 focus:ring-violet-500/30 transition-all duration-300 text-sm"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-white/60 text-sm font-medium mb-2">
                        <span className="flex items-center gap-1.5">
                          <FileText size={14} className="text-violet-400" />
                          Project Type
                        </span>
                      </label>
                      <select
                        name="projectType"
                        value={formState.projectType}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-violet-500/50 focus:bg-white/[0.07] focus:ring-1 focus:ring-violet-500/30 transition-all duration-300 text-sm appearance-none cursor-pointer"
                      >
                        <option value="" className="bg-[#151515] text-white/40">Select project type</option>
                        {projectTypes.map((type) => (
                          <option key={type} value={type} className="bg-[#151515] text-white">
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-white/60 text-sm font-medium mb-2">
                        <span className="flex items-center gap-1.5">
                          Budget Range
                        </span>
                      </label>
                      <select
                        name="budget"
                        value={formState.budget}
                        onChange={handleChange}
                        className="w-full px-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-violet-500/50 focus:bg-white/[0.07] focus:ring-1 focus:ring-violet-500/30 transition-all duration-300 text-sm appearance-none cursor-pointer"
                      >
                        <option value="" className="bg-[#151515] text-white/40">Select budget (optional)</option>
                        <option value="under-5k" className="bg-[#151515] text-white">Under $5,000</option>
                        <option value="5k-10k" className="bg-[#151515] text-white">$5,000 — $10,000</option>
                        <option value="10k-25k" className="bg-[#151515] text-white">$10,000 — $25,000</option>
                        <option value="25k+" className="bg-[#151515] text-white">$25,000+</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-white/60 text-sm font-medium mb-2">
                      <span className="flex items-center gap-1.5">
                        <MessageCircle size={14} className="text-violet-400" />
                        Project Details
                      </span>
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      value={formState.message}
                      onChange={handleChange}
                      placeholder="Tell me about your project — goals, timeline, any specific challenges you're facing..."
                      className="w-full px-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:outline-none focus:border-violet-500/50 focus:bg-white/[0.07] focus:ring-1 focus:ring-violet-500/30 transition-all duration-300 text-sm resize-none leading-relaxed"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-violet-500 to-rose-500 rounded-2xl font-semibold text-white text-lg hover:opacity-90 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-xl shadow-violet-500/25 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                  >
                    {isSubmitting ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                          className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                        />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message <Send size={18} />
                      </>
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <motion.div
              className="space-y-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              {contactInfo.map((info, i) => (
                <motion.div
                  key={info.label}
                  className="bg-white/[0.03] backdrop-blur-xl border border-white/5 rounded-2xl p-5 hover:border-violet-500/15 hover:bg-white/[0.05] transition-all duration-500 group"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + i * 0.1, duration: 0.5 }}
                  whileHover={{ y: -2 }}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 bg-violet-500/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-violet-500/20 transition-colors">
                      <info.icon size={20} className="text-violet-400" />
                    </div>
                    <div>
                      <div className="text-white/30 text-xs font-medium uppercase tracking-wider mb-1">{info.label}</div>
                      {info.href ? (
                        <a
                          href={info.href}
                          className="text-white font-semibold text-sm hover:text-violet-400 transition-colors flex items-center gap-1 group/link"
                        >
                          {info.value}
                          <ArrowUpRight size={14} className="opacity-0 group-hover/link:opacity-100 transition-opacity" />
                        </a>
                      ) : (
                        <div className="text-white font-semibold text-sm">{info.value}</div>
                      )}
                      <div className="text-white/25 text-xs mt-0.5">{info.description}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              className="bg-white/[0.03] backdrop-blur-xl border border-white/5 rounded-2xl p-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.5 }}
            >
              <h3 className="text-white font-semibold mb-4">Find me online</h3>
              <div className="space-y-3">
                {socials.map((social, i) => (
                  <a
                    key={social.label}
                    href="#"
                    className="flex items-center justify-between p-3 bg-white/[0.03] border border-white/5 rounded-xl hover:border-violet-500/20 hover:bg-white/[0.05] transition-all duration-300 group"
                  >
                    <div className="flex items-center gap-3">
                      <social.icon size={18} className="text-white/30 group-hover:text-violet-400 transition-colors" />
                      <div>
                        <div className="text-white text-sm font-medium">{social.label}</div>
                        <div className="text-white/25 text-xs">{social.handle}</div>
                      </div>
                    </div>
                    <ArrowUpRight size={14} className="text-white/15 group-hover:text-violet-400 transition-colors" />
                  </a>
                ))}
              </div>
            </motion.div>

            <motion.div
              className="bg-gradient-to-br from-violet-500/10 to-rose-500/10 border border-violet-500/10 rounded-2xl p-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0, duration: 0.5 }}
            >
              <h3 className="text-white font-semibold mb-2">Quick response guaranteed</h3>
              <p className="text-white/40 text-sm leading-relaxed">
                I read every message personally and respond within 24 hours — usually much sooner. For urgent inquiries, mention it in your message and I'll prioritize accordingly.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}

export default Contact;