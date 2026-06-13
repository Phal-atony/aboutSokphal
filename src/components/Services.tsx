import { motion } from 'framer-motion';
import { Code2, LayoutDashboard, Gamepad2, CreditCard, ShieldCheck } from 'lucide-react';
import { fadeInUp, staggerContainer, staggerItem } from '../lib/animations';

const services = [
  {
    icon: Code2,
    title: 'Full Stack Web Development',
    description: 'Modern, fast websites and web apps built from frontend to backend with clean, maintainable code.',
  },
  {
    icon: LayoutDashboard,
    title: 'Admin Dashboard Development',
    description: 'Custom dashboards with analytics, role-based access, and full management of products, orders, and users.',
  },
  {
    icon: Gamepad2,
    title: 'Game Top-up Website Development',
    description: 'Complete top-up platforms with product catalogs, order flow, and automated delivery for digital goods.',
  },
  {
    icon: CreditCard,
    title: 'Payment Integration',
    description: 'Secure checkout with KHQR, payment webhooks, and reliable order confirmation handling.',
  },
  {
    icon: ShieldCheck,
    title: 'Website Security Hardening',
    description: 'Authentication, rate limiting, security headers, and best practices to protect your platform.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-[#0c0717] text-white relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-fuchsia-500/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.span variants={fadeInUp} className="text-violet-400 font-semibold text-sm uppercase tracking-[0.2em]">
            What I Do
          </motion.span>
          <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mt-4">
            Services
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-gray-400 mt-4 max-w-2xl mx-auto">
            End-to-end help for businesses that need reliable, secure web products.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div key={i} variants={staggerItem} whileHover={{ scale: 1.02, y: -5 }} className="group relative">
                <div className="relative h-full bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-2xl p-6 lg:p-8 hover:bg-white/[0.06] hover:border-violet-500/20 transition-all duration-300 overflow-hidden">
                  <div className="relative z-10">
                    <div className="w-14 h-14 rounded-xl bg-violet-500/10 flex items-center justify-center mb-5">
                      <Icon className="w-7 h-7 text-violet-400" />
                    </div>
                    <h3 className="text-lg font-bold mb-3 group-hover:text-violet-400 transition-colors">{s.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{s.description}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
