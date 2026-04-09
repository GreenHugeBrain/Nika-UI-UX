import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, ArrowUpRight, Mail, Dribbble, Twitter, Linkedin, Instagram } from 'lucide-react';

function Footer() {
  return (
    <footer className="relative bg-[#080808] border-t border-white/5">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-violet-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-rose-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-5">
              <div className="w-9 h-9 bg-gradient-to-br from-violet-400 to-rose-400 rounded-xl flex items-center justify-center">
                <Sparkles size={18} className="text-white" />
              </div>
              <span className="text-lg font-bold text-white tracking-tight">
                Nika<span className="text-white/40 font-normal ml-1">UI/UX</span>
              </span>
            </Link>
            <p className="text-white/40 text-sm leading-relaxed mb-6">
              Crafting thoughtful digital experiences that connect brands with people through intuitive design and warm aesthetics.
            </p>
            <div className="flex gap-3">
              {[
                { icon: Dribbble, label: 'Dribbble' },
                { icon: Twitter, label: 'Twitter' },
                { icon: Linkedin, label: 'LinkedIn' },
                { icon: Instagram, label: 'Instagram' }
              ].map((social) => (
                <a
                  key={social.label}
                  href="#"
                  aria-label={social.label}
                  className="w-9 h-9 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all duration-300"
                >
                  <social.icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-5">Navigation</h4>
            <ul className="space-y-3">
              {[
                { name: 'Home', path: '/' },
                { name: 'Work', path: '/work' },
                { name: 'About', path: '/about' },
                { name: 'Contact', path: '/contact' }
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-white/40 text-sm hover:text-white transition-colors duration-300 flex items-center gap-1 group"
                  >
                    {link.name}
                    <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-5">Services</h4>
            <ul className="space-y-3">
              {['UI Design', 'UX Research', 'Design Systems', 'Brand Identity', 'Prototyping', 'User Testing'].map(
                (service) => (
                  <li key={service}>
                    <span className="text-white/40 text-sm hover:text-white transition-colors duration-300 cursor-default">
                      {service}
                    </span>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-5">Get in Touch</h4>
            <div className="space-y-4">
              <a
                href="mailto:hi@nika.design"
                className="flex items-center gap-2 text-white/40 text-sm hover:text-violet-400 transition-colors duration-300"
              >
                <Mail size={16} />
                hi@nika.design
              </a>
              <p className="text-white/30 text-xs leading-relaxed">
                Based in Tbilisi, Georgia. Available for remote projects worldwide. Typically responds within 24 hours.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white/60 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all duration-300"
              >
                Start a project <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-white/20 text-xs">
            © {new Date().getFullYear()} Nika UI/UX. All rights reserved.
          </p>
          <p className="text-white/20 text-xs">
            Designed & built with care in Tbilisi, Georgia
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;