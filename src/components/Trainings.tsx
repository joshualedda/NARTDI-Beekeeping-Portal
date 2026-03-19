import { motion } from 'motion/react';
import { Calendar, MapPin, Clock, Users, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { trainingsData } from '../data/trainings';

export default function Trainings() {
  return (
    <section id="trainings" className="py-28 bg-white relative overflow-hidden">
      {/* Subtle background blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-100/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-100/50 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block py-1.5 px-4 rounded-full bg-emerald-100 border border-emerald-200 text-emerald-700 text-sm font-bold tracking-wider uppercase mb-5"
            >
              Training Calendar
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-black text-stone-900 mb-4 leading-tight"
            >
              Upcoming{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-teal-500">
                Trainings
              </span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg text-stone-500 leading-relaxed"
            >
              Find the perfect course for your skill level and join our community of passionate beekeepers.
            </motion.p>
          </div>
          <Link
            to="/trainings"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="group flex items-center gap-2 text-emerald-600 font-bold hover:text-emerald-700 transition-colors whitespace-nowrap"
          >
            View Full Calendar
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {trainingsData.map((training, index) => (
            <motion.div
              key={training.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.5, ease: 'easeOut' }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="group bg-white rounded-3xl overflow-hidden shadow-md border border-stone-100 hover:shadow-2xl hover:border-stone-200 transition-all duration-300 flex flex-col"
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={training.image}
                  alt={training.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 to-transparent" />
                {/* Badges */}
                <div className="absolute top-4 left-4 right-4 flex items-start justify-between">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-gradient-to-r ${training.levelColor} text-white shadow-lg`}>
                    {training.level}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg ${
                    training.status === 'Upcoming'
                      ? 'bg-white/95 text-emerald-600'
                      : 'bg-stone-900/70 text-stone-300'
                  }`}>
                    {training.status}
                  </span>
                </div>
                {/* Seats indicator */}
                {training.status === 'Upcoming' && (
                  <div className="absolute bottom-4 left-4 flex items-center gap-1.5 text-white text-xs font-semibold">
                    <Users className="w-3.5 h-3.5" />
                    {training.seats} seats left
                  </div>
                )}
              </div>

              {/* Body */}
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-stone-900 mb-4 line-clamp-2 group-hover:text-amber-600 transition-colors">
                  {training.title}
                </h3>

                <div className="space-y-2.5 mb-6 flex-grow">
                  {[
                    { icon: Calendar, label: training.date },
                    { icon: Clock, label: training.time },
                    { icon: MapPin, label: training.location },
                  ].map(({ icon: Icon, label }) => (
                    <div key={label} className="flex items-center gap-3 text-stone-500">
                      <div className="w-8 h-8 rounded-lg bg-stone-50 border border-stone-100 flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4 text-amber-500" />
                      </div>
                      <span className="text-sm font-medium">{label}</span>
                    </div>
                  ))}
                </div>

                <Link
                  to={`/trainings/${training.slug}`}
                  className={`group/btn w-full py-3.5 rounded-2xl font-bold text-sm transition-all duration-300 flex items-center justify-center gap-2 shadow-sm ${
                    training.status === 'Upcoming'
                      ? 'bg-stone-900 text-white hover:bg-emerald-600 hover:shadow-lg hover:shadow-emerald-500/20'
                      : 'bg-stone-100 text-stone-600 hover:bg-stone-200 border border-stone-200'
                  }`}
                >
                  {training.status === 'Upcoming' ? 'View Details' : 'View Recap'}
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
