import { motion } from 'framer-motion';
import { Github, Send, Facebook, Globe, Zap, BadgeCheck } from 'lucide-react';
import { staggerContainer, blurIn, fadeInUp } from '../lib/animations';

const stats = [
  { label: 'Years Experience', value: '1+' },
  { label: 'Projects Built', value: '5+' },
  { label: 'Live Business Website', value: '1' },
  { label: 'Based', value: 'Cambodia' },
];

const socials = [
  { icon: Github, href: '#' },
  { icon: Send, href: '#' },
  { icon: Facebook, href: '#' },
  { icon: Globe, href: 'https://www.jasmintopup.site' },
];

export default function Hero() {
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="home" className="min-h-screen flex items-center relative overflow-hidden pt-28 pb-16 text-white">
      <div className="absolute inset-0 bg-[#0c0717]" />
      <motion.div
        className="absolute inset-0 opacity-60"
        style={{ background: 'radial-gradient(circle at 50% 0%, rgba(139,92,246,0.25) 0%, transparent 55%)' }}
        animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.6, 0.4] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#1a0f33]/40 to-[#0c0717]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left column */}
          <div>
            <motion.div variants={blurIn} className="mb-6">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold bg-violet-500/10 border border-violet-500/30 text-violet-300">
                <span className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />
                Available for work
              </span>
            </motion.div>

            <motion.h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold mb-4 leading-tight" variants={blurIn}>
              <span className="text-white">Hi, I'm</span>
              <br />
              <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-fuchsia-400 bg-clip-text text-transparent">
                Sokphal
              </span>
            </motion.h1>

            <motion.p className="text-xl sm:text-2xl text-violet-300 mb-4 font-semibold" variants={fadeInUp}>
              Full Stack Developer &amp; Founder of JASMINTOPUP
            </motion.p>

            <motion.p className="text-gray-400 text-lg max-w-xl mb-10" variants={fadeInUp}>
              I build modern web applications, payment systems, admin dashboards, and digital top-up platforms.
            </motion.p>

            <motion.div className="flex flex-wrap gap-4 mb-10" variants={fadeInUp}>
              <motion.button
                onClick={() => scrollTo('projects')}
                className="px-8 py-4 bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white rounded-full font-semibold text-base shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 transition-all duration-300 flex items-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                View My Work
                <span aria-hidden>→</span>
              </motion.button>
              <motion.button
                onClick={() => scrollTo('contact')}
                className="px-8 py-4 bg-transparent border border-white/15 text-white rounded-full font-semibold text-base hover:bg-white/5 hover:border-white/30 transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                Contact Me
              </motion.button>
            </motion.div>

            <motion.div className="flex gap-3" variants={fadeInUp}>
              {socials.map((s, i) => {
                const Icon = s.icon;
                return (
                  <motion.a
                    key={i}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -2 }}
                    className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-violet-300 hover:border-violet-500/30 transition-all"
                  >
                    <Icon className="w-5 h-5" />
                  </motion.a>
                );
              })}
            </motion.div>
          </div>

          {/* Right column - profile */}
          <motion.div variants={blurIn} className="relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-sm aspect-square rounded-[3rem] bg-gradient-to-br from-violet-700/40 via-purple-800/30 to-fuchsia-700/20 border border-white/10 overflow-hidden flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-br from-violet-500/20 to-fuchsia-500/10" />
              <span className="relative text-7xl font-extrabold bg-gradient-to-br from-violet-300 to-fuchsia-300 bg-clip-text text-transparent">
                S
              </span>
            </div>

            <motion.div
              className="absolute top-6 -right-2 sm:right-2 bg-[#1a1029]/90 backdrop-blur border border-white/10 rounded-full px-4 py-2 flex items-center gap-2 shadow-xl"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <Zap className="w-4 h-4 text-fuchsia-400" />
              <span className="text-sm font-semibold text-white whitespace-nowrap">1+ Years Exp</span>
            </motion.div>

            <motion.div
              className="absolute bottom-6 -left-2 sm:left-2 bg-[#1a1029]/90 backdrop-blur border border-violet-500/30 rounded-full px-4 py-2 flex items-center gap-2 shadow-xl"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
            >
              <BadgeCheck className="w-4 h-4 text-violet-400" />
              <span className="text-sm font-semibold text-white whitespace-nowrap">5+ Projects</span>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto mt-20"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              className="bg-white/[0.03] backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/[0.06] hover:border-violet-500/20 transition-all duration-300"
            >
              <div
                className={`mb-2 font-extrabold ${
                  stat.value === 'Cambodia'
                    ? 'text-2xl sm:text-3xl bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent'
                    : 'text-3xl sm:text-4xl text-violet-400'
                }`}
              >
                {stat.value}
              </div>
              <div className="text-gray-400 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
