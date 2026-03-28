import { motion } from 'motion/react';
import { ZoomIn } from 'lucide-react';

import img1 from '../assets/trainings/beekeeping-1/1.jpg';
import img2 from '../assets/trainings/beekeeping-2/1.jpg';
import img3 from '../assets/trainings/beekeeping-1/training-recap-1.jpg';
import img4 from '../assets/trainings/beekeeping-2/training-recap-2.jpg';
import img5 from '../assets/trainings/beekeeping-1/training-recap-2.jpg';
import img6 from '../assets/trainings/beekeeping-1/training-recap-3.jpg';
import img7 from '../assets/trainings/beekeeping-2/training-recap-3.jpg';

const galleryImages = [
  {
    id: 1,
    src: img1,
    caption: 'First-day Introduction',
    span: 'md:col-span-2 md:row-span-2',
  },
  {
    id: 2,
    src: img2,
    caption: 'Hive Inspection Training',
    span: '',
  },
  {
    id: 3,
    src: img3,
    caption: 'Honey Extraction Day',
    span: '',
  },
  {
    id: 4,
    src: img4,
    caption: 'Field Workshop Session',
    span: '',
  },
  {
    id: 5,
    src: img5,
    caption: 'Nature & Pollinator Walk',
    span: '',
  },
  {
    id: 6,
    src: img6,
    caption: 'Beeswax Processing Lab',
    span: '',
  },
  {
    id: 7,
    src: img7,
    caption: 'Training Wrap-up',
    span: '',
  },
];

export default function Gallery() {
  return (
    <section className="py-28 bg-gradient-to-b from-white to-stone-950 relative overflow-hidden">
      {/* Gradient overlay from white to dark for drama */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block py-1.5 px-4 rounded-full bg-amber-100 border border-amber-200 text-amber-700 text-sm font-bold tracking-wider uppercase mb-5"
          >
            Visual Gallery
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-black text-stone-900 mb-5 leading-tight"
          >
            Moments from{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-orange-500">
              Past Trainings
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-stone-500 leading-relaxed"
          >
            Get a glimpse of the immersive, hands-on experience our students enjoy at every session.
          </motion.p>
        </div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 grid-rows-auto md:grid-rows-3 gap-4 auto-rows-[200px]">
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: index * 0.08, duration: 0.5, ease: 'easeOut' }}
              className={`relative group rounded-3xl overflow-hidden cursor-pointer ${image.span}`}
            >
              <img
                src={image.src}
                alt={image.caption}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/85 via-stone-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-400 flex flex-col items-center justify-end">
                <div className="p-5 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="flex items-center justify-between">
                    <p className="text-white font-bold text-base">{image.caption}</p>
                    <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                      <ZoomIn className="w-4 h-4 text-white" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Subtle border glow on hover */}
              <div className="absolute inset-0 rounded-3xl ring-2 ring-amber-400/0 group-hover:ring-amber-400/50 transition-all duration-300 pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
