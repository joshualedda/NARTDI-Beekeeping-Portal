import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, ExternalLink, ZoomIn, Leaf } from 'lucide-react';

// ── Images ─────────────────────────────────────────────
import b1_1  from '../assets/trainings/beekeeping-1/1.jpg';
import b1_r1 from '../assets/trainings/beekeeping-1/training-recap-1.jpg';
import b1_r2 from '../assets/trainings/beekeeping-1/training-recap-2.jpg';
import b1_r3 from '../assets/trainings/beekeeping-1/training-recap-3.jpg';
import b2_1  from '../assets/trainings/beekeeping-2/1.JPG';
import b2_r1 from '../assets/trainings/beekeeping-2/training-recap-1.JPG';
import b2_r2 from '../assets/trainings/beekeeping-2/training-recap-2.JPG';
import b2_r3 from '../assets/trainings/beekeeping-2/training-recap-3.jpg';
import b3_1  from '../assets/trainings/beekeeping-3/1.JPG';
import b3_2  from '../assets/trainings/beekeeping-3/2.JPG';
import b3_3  from '../assets/trainings/beekeeping-3/3.JPG';
import b3_4  from '../assets/trainings/beekeeping-3/4.JPG';
import b3_5  from '../assets/trainings/beekeeping-3/5.JPG';
import b3_6  from '../assets/trainings/beekeeping-3/6.JPG';
import b3_7  from '../assets/trainings/beekeeping-3/7.JPG';
import b3_8  from '../assets/trainings/beekeeping-3/8.JPG';

// ── Gallery data (visitor-focused captions) ───────────
const GALLERY = [
  { src: b1_1,  tag: 'Living Hive',     caption: 'A thriving bee colony',        desc: 'Tens of thousands of bees working in perfect harmony inside a single hive.' },
  { src: b2_1,  tag: 'Bee Colony',      caption: 'Life inside the hive',         desc: 'Every comb cell tells a story — from fresh nectar to capped golden honey.' },
  { src: b3_1,  tag: 'Apiary Tour',     caption: 'Our apiary grounds',           desc: 'The DMMMSU-NARTDI apiary is home to dozens of managed honeybee colonies.' },
  { src: b1_r1, tag: 'Hive Frames',     caption: 'Inspecting the frames',        desc: 'Lifting a frame reveals the colonys health, population, and honey progress.' },
  { src: b2_r1, tag: 'Queen Bee',       caption: 'Finding the queen',            desc: 'Spotting the queen takes a trained eye — she keeps the entire colony alive.' },
  { src: b3_2,  tag: 'Bee Health',      caption: 'Healthy colony check',         desc: 'Healthy bees are calm, well-fed, and organized. See the difference up close.' },
  { src: b1_r2, tag: 'Honeycomb',       caption: 'Golden honeycomb',             desc: "Natural beeswax comb is one of nature's most efficient structures." },
  { src: b2_r2, tag: 'Nectar Flow',     caption: 'Seasonal nectar flow',         desc: 'Bees visit thousands of flowers daily to gather nectar and pollen.' },
  { src: b3_3,  tag: 'Bee Behavior',    caption: 'Worker bees in action',        desc: 'Worker bees perform dozens of roles — nurse, guard, forager, and more.' },
  { src: b1_r3, tag: 'Honey Harvest',   caption: 'Raw honey extraction',         desc: 'Filipino honey has a distinct floral aroma reflecting local biodiversity.' },
  { src: b2_r3, tag: 'Wax & Honey',     caption: 'Capped honey stores',          desc: 'Bees seal ripe honey with wax — it stays fresh for thousands of years.' },
  { src: b3_4,  tag: 'Community',       caption: 'Beekeeping community',         desc: 'Beekeeping is a practice that connects people to nature and each other.' },
  { src: b3_5,  tag: 'Safety',          caption: 'Protective beekeeping gear',   desc: 'The right protection makes all the difference for safe hive work.' },
  { src: b3_6,  tag: 'Apiculture',      caption: 'The art of apiculture',        desc: 'Apiculture is one of the oldest agricultural practices in the world.' },
  { src: b3_7,  tag: 'Pollinators',     caption: "Nature's top pollinators",    desc: "Bees pollinate over 80% of the world's flowering plants and food crops." },
  { src: b3_8,  tag: 'Sustainability',  caption: 'Sustainable beekeeping',       desc: 'Responsible apiaries help restore local ecosystems and wild bee populations.' },
];

// Featured (large) items to highlight — indices based on GALLERY
const FEATURED_INDICES = [0, 4, 8, 12];

export default function ApiaryGallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const prev = () => setLightbox((i) => (i == null ? null : (i - 1 + GALLERY.length) % GALLERY.length));
  const next = () => setLightbox((i) => (i == null ? null : (i + 1) % GALLERY.length));

  return (
    <section className="py-28 bg-stone-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Header ─────────────────────────── */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div className="max-w-xl">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-emerald-100 border border-emerald-200 text-emerald-700 text-xs font-bold tracking-widest uppercase mb-5"
            >
              <Leaf className="w-3 h-3" />
              Life at the Apiary
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 }}
              className="text-4xl md:text-5xl font-black text-stone-900 leading-tight mb-4"
            >
              Explore Our <span className="text-amber-500">Apiary</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="text-stone-500 text-lg leading-relaxed"
            >
              Curious about bees? Step inside our apiary and discover the fascinating world of honeybees — from busy hive life to the golden honey they produce.
            </motion.p>
          </div>

          <motion.a
            href="https://drive.google.com/drive/folders/"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="shrink-0 inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-stone-900 font-bold px-6 py-3.5 rounded-2xl shadow-lg shadow-amber-500/20 hover:shadow-amber-400/30 hover:-translate-y-0.5 transition-all duration-300 text-sm"
          >
            View Full Gallery
            <ExternalLink className="w-4 h-4" />
          </motion.a>
        </div>

        {/* ── Masonry-style grid ─────────────── */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
          {GALLERY.map((item, i) => {
            const isFeatured = FEATURED_INDICES.includes(i);
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ delay: (i % 4) * 0.06, duration: 0.45, ease: 'easeOut' }}
                onClick={() => setLightbox(i)}
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
                className={`group relative rounded-2xl overflow-hidden cursor-pointer bg-stone-200 shadow-sm hover:shadow-xl hover:shadow-stone-900/10 transition-shadow duration-300 ${
                  isFeatured ? 'col-span-2 row-span-2 aspect-square' : 'aspect-[4/3]'
                }`}
              >
                <img
                  src={item.src}
                  alt={item.caption}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />

                {/* Dark gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/65 via-stone-950/10 to-transparent" />

                {/* Tag pill */}
                <div className="absolute top-3 left-3">
                  <span className="bg-white/20 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-full border border-white/20">
                    {item.tag}
                  </span>
                </div>

                {/* Zoom icon */}
                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-8 h-8 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center border border-white/20">
                    <ZoomIn className="w-4 h-4 text-white" />
                  </div>
                </div>

                {/* Caption */}
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="text-white font-bold text-sm leading-snug">{item.caption}</p>
                  <AnimatePresence>
                    {hoveredIdx === i && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="text-stone-300 text-xs mt-1 leading-snug line-clamp-2 overflow-hidden"
                      >
                        {item.desc}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* ── Visitor nudge ──────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="mt-14 text-center"
        >
          <p className="text-stone-400 text-sm font-medium">
          Want to see our bees and experience the apiary in person?{' '}
            <a href="/trainings" className="text-amber-600 font-bold hover:text-amber-700 transition-colors">
              Plan Your Visit →
            </a>
          </p>
        </motion.div>
      </div>

      {/* ── Lightbox ──────────────────────── */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            key="lb"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-stone-950/95 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.93, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.93, opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="relative max-w-4xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Image */}
              <div className="rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src={GALLERY[lightbox].src}
                  alt={GALLERY[lightbox].caption}
                  className="w-full max-h-[72vh] object-contain bg-stone-900"
                />
              </div>

              {/* Caption */}
              <div className="mt-4 flex items-start justify-between gap-4 px-1">
                <div>
                  <span className="inline-block bg-emerald-500/20 text-emerald-400 text-[10px] font-bold px-2 py-0.5 rounded-full mb-2">
                    {GALLERY[lightbox].tag}
                  </span>
                  <h3 className="text-white font-black text-xl">{GALLERY[lightbox].caption}</h3>
                  <p className="text-stone-400 text-sm mt-1 leading-relaxed max-w-lg">{GALLERY[lightbox].desc}</p>
                </div>
                <span className="text-stone-600 text-sm font-bold tabular-nums shrink-0 mt-1">
                  {lightbox + 1}/{GALLERY.length}
                </span>
              </div>

              {/* Prev */}
              <button
                onClick={prev}
                className="absolute left-0 top-[36%] -translate-x-14 w-11 h-11 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/10 flex items-center justify-center text-white transition-all"
                aria-label="Previous"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Next */}
              <button
                onClick={next}
                className="absolute right-0 top-[36%] translate-x-14 w-11 h-11 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/10 flex items-center justify-center text-white transition-all"
                aria-label="Next"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Close */}
              <button
                onClick={() => setLightbox(null)}
                className="absolute -top-3 -right-3 w-9 h-9 rounded-full bg-stone-700 hover:bg-stone-600 border border-stone-600 flex items-center justify-center text-white transition-all shadow-xl"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
