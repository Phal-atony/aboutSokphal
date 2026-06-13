import { motion } from 'framer-motion';
import { Github, Send, Facebook, Globe } from 'lucide-react';

const footerLinks = [
  { name: 'About', id: 'about' },
  { name: 'Skills', id: 'skills' },
  { name: 'Projects', id: 'projects' },
  { name: 'Experience', id: 'experience' },
  { name: 'Services', id: 'services' },
  { name: 'Contact', id: 'contact' },
];

const socials = [
  { icon: Github, href: '#' },
  { icon: Send, href: '#' },
  { icon: Facebook, href: '#' },
  { icon: Globe, href: 'https://www.jasmintopup.site' },
];

export default function Footer() {
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer className="bg-[#0c0717] text-white relative overflow-hidden">
      <div className="h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-10 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center font-extrabold text-2xl mb-4">
              <span className="text-white">&lt;Sokphal</span>
              <span className="text-violet-400 mx-0.5">/</span>
              <span className="text-white">&gt;</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-1">Founder of JASMINTOPUP</p>
            <p className="text-gray-500 text-sm">Built with care in Cambodia.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className="font-bold mb-4 uppercase tracking-wider text-sm text-gray-300">Navigation</h3>
            <div className="flex flex-col gap-3">
              {footerLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => scrollTo(link.id)}
                  className="text-left text-gray-400 text-sm hover:text-violet-400 transition-colors"
                >
                  {link.name}
                </button>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="font-bold mb-4 uppercase tracking-wider text-sm text-gray-300">Connect</h3>
            <div className="flex gap-3">
              {socials.map((s, i) => {
                const Icon = s.icon;
                return (
                  <a
                    key={i}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-violet-300 hover:border-violet-500/30 transition-all"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </motion.div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm">&copy; 2026 Sokphal. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
