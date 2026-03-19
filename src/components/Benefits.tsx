import { motion } from 'motion/react';

const benefits = [
  {
    emoji: '🐝',
    gradient: 'from-amber-400 to-yellow-400',
    bg: 'from-amber-50 to-yellow-50',
    border: 'border-amber-200',
    tag: 'Core Skill',
    title: 'Hive Management',
    description: 'Learn to inspect, maintain, and protect your colonies throughout the seasons. Understand bee behavior, disease prevention, and optimal hive conditions.',
  },
  {
    emoji: '🍯',
    gradient: 'from-orange-400 to-amber-500',
    bg: 'from-orange-50 to-amber-50',
    border: 'border-orange-200',
    tag: 'Harvesting',
    title: 'Honey Extraction',
    description: 'Master the techniques of extracting, filtering, and bottling pure honey safely. Learn about honey grades, quality testing, and storage best practices.',
  },
  {
    emoji: '🌿',
    gradient: 'from-emerald-400 to-teal-500',
    bg: 'from-emerald-50 to-teal-50',
    border: 'border-emerald-200',
    tag: 'Eco-Friendly',
    title: 'Sustainable Practices',
    description: 'Adopt eco-friendly methods that support bee health and local ecosystems. Learn pollinator protection, organic pest management, and habitat restoration.',
  },
  {
    emoji: '🏅',
    gradient: 'from-violet-400 to-purple-500',
    bg: 'from-violet-50 to-purple-50',
    border: 'border-violet-200',
    tag: 'Credential',
    title: 'Certified Program',
    description: 'Earn a nationally recognized certificate upon completion. Our curriculum is accredited and designed in partnership with leading apiculture associations.',
  },
];

export default function Benefits() {
  return (
    <section id="about" className="py-28 bg-gradient-to-b from-stone-50 to-white relative overflow-hidden">
      {/* Background honeycomb decoration */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none select-none">
        <div className="absolute text-stone-900 text-6xl leading-tight grid grid-cols-[repeat(20,1fr)] gap-2 transform -rotate-12 scale-150 -translate-x-10 -translate-y-10">
          {[...Array(100)].map((_, i) => <span key={i}>⬡</span>)}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block py-1.5 px-4 rounded-full bg-amber-100 border border-amber-200 text-amber-700 text-sm font-bold tracking-wider uppercase mb-5"
          >
            Why Choose Us
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-black text-stone-900 mb-5 leading-tight"
          >
            Everything You Need to{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-emerald-500">
              Thrive as a Beekeeper
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-stone-500 leading-relaxed"
          >
            Whether you're a complete beginner or a seasoned apiarist, our hands-on training provides everything you need to grow with confidence.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12, duration: 0.5, ease: 'easeOut' }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className={`group relative bg-gradient-to-br ${benefit.bg} rounded-3xl p-7 border ${benefit.border} shadow-sm hover:shadow-2xl transition-shadow duration-300`}
            >
              {/* Tag */}
              <span className={`inline-block text-xs font-bold tracking-wider uppercase py-0.5 px-2.5 rounded-full bg-gradient-to-r ${benefit.gradient} text-white mb-5`}>
                {benefit.tag}
              </span>

              {/* Icon */}
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${benefit.gradient} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <span className="text-3xl">{benefit.emoji}</span>
              </div>

              <h3 className="text-xl font-bold text-stone-900 mb-3">{benefit.title}</h3>
              <p className="text-stone-600 text-sm leading-relaxed">{benefit.description}</p>

              {/* Bottom accent */}
              <div className={`absolute bottom-0 left-6 right-6 h-0.5 rounded-full bg-gradient-to-r ${benefit.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
