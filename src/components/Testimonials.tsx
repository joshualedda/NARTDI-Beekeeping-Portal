import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Maria Santos',
    role: 'Hobby Farmer, California',
    avatar: '👩‍🌾',
    rating: 5,
    text: 'The Beginner Basics course completely transformed how I see beekeeping. The instructors are incredibly patient and knowledgeable. I started my own hive just 3 weeks after completing the course!',
    course: 'Beginner Beekeeping Basics',
  },
  {
    id: 2,
    name: 'James Reyes',
    role: 'Apiary Owner, Oregon',
    avatar: '👨‍🌾',
    rating: 5,
    text: 'I\'ve attended three trainings here and each one has elevated my practice. The Queen Rearing Masterclass was a game-changer. Worth every penny!',
    course: 'Queen Rearing Masterclass',
  },
  {
    id: 3,
    name: 'Lena Hofmann',
    role: 'Environmental Educator, Washington',
    avatar: '👩‍💼',
    rating: 5,
    text: 'Outstanding curriculum. The focus on sustainable practices aligns perfectly with our school\'s eco program. My students are now maintaining a demonstration hive on campus.',
    course: 'Sustainable Practices',
  },
  {
    id: 4,
    name: 'Carlos Mendoza',
    role: 'Honey Producer, Texas',
    avatar: '🧑‍🍳',
    rating: 5,
    text: 'The Honey Extraction Workshop taught me techniques I had been doing wrong for years. My yields are up 40% since implementing what I learned here.',
    course: 'Honey Extraction Workshop',
  },
];

export default function Testimonials() {
  return (
    <section className="py-28 bg-stone-950 relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block py-1.5 px-4 rounded-full bg-amber-500/15 border border-amber-500/25 text-amber-400 text-sm font-bold tracking-wider uppercase mb-5"
          >
            Testimonials
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-black text-white mb-5 leading-tight"
          >
            What Our{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-300">
              Students Say
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-stone-400 leading-relaxed"
          >
            Real stories from beekeepers who transformed their passion into practice through our programs.
          </motion.p>
        </div>

        {/* Testimonial cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5, ease: 'easeOut' }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="group relative bg-stone-900 border border-stone-800 hover:border-amber-500/30 rounded-3xl p-8 transition-all duration-300 hover:shadow-2xl hover:shadow-amber-500/5"
            >
              {/* Quote icon */}
              <div className="absolute top-8 right-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <Quote className="w-10 h-10 text-amber-400 fill-amber-400" />
              </div>

              {/* Stars */}
              <div className="flex items-center gap-1 mb-5">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                ))}
              </div>

              {/* Quote text */}
              <p className="text-stone-300 leading-relaxed text-base mb-6 relative z-10">
                "{testimonial.text}"
              </p>

              {/* Course tag */}
              <div className="mb-6">
                <span className="inline-block text-xs font-bold py-1 px-3 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400">
                  {testimonial.course}
                </span>
              </div>

              {/* Author */}
              <div className="flex items-center gap-4 pt-5 border-t border-stone-800">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-2xl shadow-lg">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-bold text-white">{testimonial.name}</div>
                  <div className="text-stone-500 text-sm">{testimonial.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Overall rating */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 text-center"
        >
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />
            ))}
          </div>
          <span className="text-stone-300 font-semibold">
            Rated <strong className="text-amber-400">4.9/5</strong> from over <strong className="text-white">500+</strong> verified student reviews
          </span>
        </motion.div>
      </div>
    </section>
  );
}
