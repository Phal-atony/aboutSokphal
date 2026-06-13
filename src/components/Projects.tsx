import { motion } from 'framer-motion';
import { ExternalLink, Check, ArrowRight } from 'lucide-react';
import { fadeInUp, staggerContainer, staggerItem } from '../lib/animations';

const featured = {
  title: 'JASMINTOPUP',
  description:
    "JASMINTOPUP is a modern Cambodian game top-up website with KHQR payment, order tracking, admin dashboard, product management, promo codes, customer management, and a secure checkout flow.",
  website: 'https://www.jasmintopup.site',
  techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Prisma', 'PostgreSQL', 'KHQR Payment', 'Cloudflare'],
  features: [
    'Game top-up ordering',
    'KHQR checkout',
    'Admin dashboard',
    'Order management',
    'Telegram notification',
    'Promo code system',
    'Secure authentication',
    'Responsive mobile design',
  ],
};

const others = [
  {
    title: 'Admin Dashboard System',
    description:
      'A modular admin panel with role-based access, analytics widgets, and CRUD management for products, orders, and customers.',
  },
  {
    title: 'Game Tournament Registration Website',
    description:
      'A registration platform for competitive gaming events with team sign-ups, bracket data, and automated confirmation flows.',
  },
  {
    title: 'Digital Product Store',
    description:
      'A storefront for digital goods with secure checkout, inventory control, and instant delivery after payment confirmation.',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-[#0e0a1c] text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0c0717] via-[#0e0a1c] to-[#0e0a1c]" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-fuchsia-500/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.span variants={fadeInUp} className="text-violet-400 font-semibold text-sm uppercase tracking-[0.2em]">
            Portfolio
          </motion.span>
          <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mt-4">
            Featured Projects
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Real products and platforms, built end-to-end.
          </motion.p>
        </motion.div>

        {/* Featured */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <div className="bg-white/[0.03] backdrop-blur-sm border border-white/10 rounded-3xl overflow-hidden p-6 sm:p-10">
            {/* Laptop mockup */}
            <div className="relative mb-10 flex justify-center">
              <div className="w-full max-w-2xl">
                <div className="rounded-t-xl bg-[#0c0717] border border-violet-500/20 p-3 sm:p-4">
                  <div className="aspect-video rounded-md bg-gradient-to-br from-violet-700/40 via-purple-900/50 to-fuchsia-700/20 flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0" style={{ background: 'radial-gradient(circle at 70% 30%, rgba(217,70,239,0.25) 0%, transparent 60%)' }} />
                    <span className="relative text-2xl sm:text-4xl font-extrabold bg-gradient-to-r from-violet-300 to-fuchsia-300 bg-clip-text text-transparent">
                      JASMINTOPUP
                    </span>
                  </div>
                </div>
                <div className="h-3 bg-gradient-to-b from-[#1a1029] to-[#0c0717] rounded-b-2xl border-x border-b border-violet-500/20" />
                <div className="h-1.5 w-1/3 mx-auto bg-white/10 rounded-full -mt-1 mb-2" />
              </div>
            </div>

            <div className="mb-2 text-violet-400 font-semibold text-xs uppercase tracking-[0.2em]">Tech Stack</div>
            <div className="flex flex-wrap gap-3 mb-8">
              {featured.techStack.map((t, i) => (
                <span key={i} className="px-4 py-2 text-sm bg-white/[0.04] border border-white/10 rounded-full text-gray-300">
                  {t}
                </span>
              ))}
            </div>

            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold bg-violet-500/10 border border-violet-500/30 text-violet-300 mb-6">
              <span className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />
              Live Project
            </span>

            <h3 className="text-2xl sm:text-4xl font-extrabold mb-4">{featured.title}</h3>
            <p className="text-gray-400 mb-8 max-w-3xl">{featured.description}</p>

            <div className="mb-2 text-violet-400 font-semibold text-xs uppercase tracking-[0.2em]">Key Features</div>
            <div className="grid sm:grid-cols-2 gap-3 mb-8">
              {featured.features.map((f, i) => (
                <div key={i} className="flex items-center gap-2 text-gray-200 text-sm">
                  <Check className="w-4 h-4 text-violet-400 flex-shrink-0" />
                  {f}
                </div>
              ))}
            </div>

            <motion.a
              href={featured.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-violet-600 to-fuchsia-500 rounded-full font-semibold hover:shadow-lg hover:shadow-violet-500/25 transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              Visit Website
              <ExternalLink className="w-4 h-4" />
            </motion.a>
          </div>
        </motion.div>

        {/* Other projects */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {others.map((p, i) => (
            <motion.div
              key={i}
              variants={staggerItem}
              whileHover={{ y: -5 }}
              className="group bg-white/[0.03] backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-violet-500/30 transition-all duration-300 flex flex-col"
            >
              <span className="inline-block px-3 py-1 text-xs font-medium bg-white/[0.05] border border-white/10 rounded-full text-gray-400 mb-4 w-fit">
                Project
              </span>
              <h4 className="text-xl font-bold mb-3 group-hover:text-violet-400 transition-colors">{p.title}</h4>
              <p className="text-gray-400 text-sm mb-6 flex-1">{p.description}</p>
              <span className="inline-flex items-center gap-1 text-violet-400 font-medium text-sm">
                Project <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
