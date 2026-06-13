import { motion } from 'framer-motion';
import { MonitorSmartphone, Server, Database, ShieldCheck } from 'lucide-react';
import { fadeInUp, staggerContainer, staggerItem } from '../lib/animations';

const GRADIENT = 'from-violet-500 to-fuchsia-500';

const categories = [
  {
    title: 'Frontend',
    icon: MonitorSmartphone,
    skills: [
      { name: 'HTML & CSS', level: 95 },
      { name: 'JavaScript', level: 90 },
      { name: 'React', level: 88 },
      { name: 'Next.js', level: 90 },
      { name: 'Tailwind CSS', level: 92 },
    ],
  },
  {
    title: 'Backend',
    icon: Server,
    skills: [
      { name: 'Node.js', level: 85 },
      { name: 'Next.js API Routes', level: 88 },
      { name: 'REST APIs', level: 87 },
      { name: 'Prisma ORM', level: 84 },
      { name: 'PostgreSQL', level: 82 },
    ],
  },
  {
    title: 'Database & Hosting',
    icon: Database,
    skills: [
      { name: 'Neon PostgreSQL', level: 85 },
      { name: 'Vercel', level: 90 },
      { name: 'Render', level: 80 },
      { name: 'Cloudflare', level: 82 },
      { name: 'Git & GitHub', level: 90 },
    ],
  },
  {
    title: 'Security & Payments',
    icon: ShieldCheck,
    skills: [
      { name: 'Admin Authentication', level: 86 },
      { name: 'Rate Limiting', level: 80 },
      { name: 'Payment Webhooks', level: 84 },
      { name: 'KHQR Integration', level: 88 },
      { name: 'Security Headers', level: 83 },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-[#0c0717] text-white relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `radial-gradient(circle at 25px 25px, rgba(255,255,255,0.1) 2px, transparent 0)`,
          backgroundSize: '50px 50px',
        }}
      />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.span variants={fadeInUp} className="text-violet-400 font-semibold text-sm uppercase tracking-[0.2em]">
            Toolkit
          </motion.span>
          <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mt-4">
            Skills &amp; Expertise
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-gray-400 mt-4 max-w-2xl mx-auto">
            A focused toolkit for building secure, modern, business-ready web products.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
          className="grid lg:grid-cols-2 gap-6 lg:gap-8"
        >
          {categories.map((cat, ci) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={ci}
                variants={staggerItem}
                className="bg-white/[0.03] backdrop-blur-sm border border-white/10 rounded-3xl p-6 lg:p-8 hover:border-violet-500/20 transition-all duration-300"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-violet-500/10 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-violet-400" />
                  </div>
                  <h3 className="text-xl font-bold">{cat.title}</h3>
                </div>
                <div className="space-y-5">
                  {cat.skills.map((skill, si) => (
                    <div key={si}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-200">{skill.name}</span>
                        <span className="text-gray-500 text-sm">{skill.level}%</span>
                      </div>
                      <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                          className={`h-full bg-gradient-to-r ${GRADIENT} rounded-full`}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: ci * 0.1 + si * 0.05, ease: 'easeOut' }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
