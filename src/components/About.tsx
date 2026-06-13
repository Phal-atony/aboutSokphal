import { motion } from 'framer-motion';
import { Mail, MapPin, CheckCircle2 } from 'lucide-react';
import { slideInFromLeft, slideInFromRight, fadeInUp, staggerContainer } from '../lib/animations';

const infoCards = [
  { icon: Mail, label: 'Email', value: 'support@example.com', href: 'mailto:support@example.com' },
  { icon: MapPin, label: 'Location', value: 'Cambodia', href: null },
  { icon: CheckCircle2, label: 'Availability', value: 'Open to new projects', href: null },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-[#0e0a1c] text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0c0717] via-[#0e0a1c] to-[#0e0a1c]" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center"
        >
          <motion.div variants={slideInFromLeft} className="relative">
            <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
              <div className="aspect-[4/3] bg-gradient-to-br from-violet-700/40 via-purple-900/40 to-fuchsia-700/20 flex items-center justify-center relative">
                <div className="absolute inset-0" style={{ background: 'radial-gradient(circle at 50% 40%, rgba(168,85,247,0.35) 0%, transparent 60%)' }} />
                <div className="relative grid grid-cols-3 gap-3 px-8">
                  {[0, 1, 2].map((i) => (
                    <div key={i} className="w-20 h-14 sm:w-28 sm:h-20 rounded-md bg-[#0c0717]/80 border border-violet-500/30" />
                  ))}
                </div>
              </div>
              <div className="absolute bottom-4 left-4 right-4">
                <div className="bg-[#1a1029]/90 backdrop-blur border border-white/10 rounded-2xl px-5 py-3 text-center">
                  <span className="text-violet-300 font-semibold">Founder of JASMINTOPUP</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div variants={slideInFromRight}>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-violet-400 font-semibold text-sm uppercase tracking-[0.2em]"
            >
              About Me
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mt-4 mb-6"
            >
              The Person Behind the Code
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-gray-400 text-lg leading-relaxed mb-8"
            >
              I'm a developer from Cambodia who builds modern websites, dashboards, payment systems, and online store
              platforms. I focus on clean UI, secure backend logic, fast performance, and real business use cases.
            </motion.p>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-4"
            >
              {infoCards.map((info, i) => {
                const Icon = info.icon;
                const content = (
                  <div className="flex items-center gap-4 bg-white/[0.03] border border-white/10 rounded-2xl p-5 hover:border-violet-500/30 hover:bg-white/[0.05] transition-all">
                    <div className="w-11 h-11 rounded-xl bg-violet-500/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-violet-400" />
                    </div>
                    <div>
                      <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">{info.label}</p>
                      <p className="text-white font-semibold">{info.value}</p>
                    </div>
                  </div>
                );
                return (
                  <motion.div key={i} variants={fadeInUp}>
                    {info.href ? (
                      <a href={info.href} className="block">
                        {content}
                      </a>
                    ) : (
                      content
                    )}
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
