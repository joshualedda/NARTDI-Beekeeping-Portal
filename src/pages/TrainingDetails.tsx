import { useState, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ChevronRight,
  ArrowLeft,
  Calendar,
  Clock,
  MapPin,
  Users,
  Award,
  User,
  FileText,
  Film,
  Presentation,
  FileCheck,
  ExternalLink,
  Download,
  Image,
  ClipboardList,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { trainingsData, type Training, type MaterialType } from '../data/trainings';
import certUrl from '../assets/images/certificate.png';

/* ─── helpers ─────────────────────────────────────────── */

function materialIcon(type: MaterialType) {
  const cls = 'w-5 h-5';
  switch (type) {
    case 'PDF':   return <FileText className={cls} />;
    case 'PPT':   return <Presentation className={cls} />;
    case 'Video': return <Film className={cls} />;
    case 'Doc':   return <FileCheck className={cls} />;
  }
}

function materialColor(type: MaterialType) {
  switch (type) {
    case 'PDF':   return 'bg-red-50 border-red-200 text-red-600 hover:bg-red-600';
    case 'PPT':   return 'bg-orange-50 border-orange-200 text-orange-600 hover:bg-orange-600';
    case 'Video': return 'bg-violet-50 border-violet-200 text-violet-600 hover:bg-violet-600';
    case 'Doc':   return 'bg-blue-50 border-blue-200 text-blue-600 hover:bg-blue-600';
  }
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5, ease: 'easeOut' } }),
};

/* ─── section wrapper ─────────────────────────────────── */

function Section({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      variants={fadeUp}
      className={`bg-white rounded-3xl border border-stone-100 shadow-sm p-8 ${className}`}
    >
      {children}
    </motion.section>
  );
}

function SectionTitle({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <div className="flex items-center gap-3 mb-7">
      <div className="w-10 h-10 rounded-xl bg-amber-100 border border-amber-200 flex items-center justify-center text-amber-600 shrink-0">
        {icon}
      </div>
      <h2 className="text-xl font-bold text-stone-900">{children}</h2>
    </div>
  );
}

/* ─── main component ──────────────────────────────────── */

export default function TrainingDetails() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  
  const training = trainingsData.find((t) => t.slug === slug);
  const [activeGalleryIdx, setActiveGalleryIdx] = useState<number | null>(null);

  if (!training) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-stone-50">
        <p className="text-stone-500 mb-4 text-lg">Training not found.</p>
        <Link to="/" className="text-amber-600 font-semibold hover:text-amber-700">← Back to Home</Link>
      </div>
    );
  }

  const isUpcoming = training.status === 'Upcoming';
  const seatsPercent = Math.round(((training.maxParticipants - training.seats) / training.maxParticipants) * 100);

  const handleBack = () => {
    navigate('/');
    setTimeout(() => {
      document.getElementById('trainings')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <div className="min-h-screen bg-stone-50">

      {/* ── Sticky top bar (breadcrumb + back) ───────────── */}
      <div className="sticky top-0 z-40 bg-white/90 backdrop-blur-xl border-b border-stone-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-2">
          <button
            onClick={handleBack}
            className="flex items-center gap-1.5 text-stone-500 hover:text-amber-600 transition-colors text-sm font-medium mr-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
          <span className="text-stone-300">|</span>
          <button onClick={handleBack} className="text-stone-500 hover:text-amber-600 transition-colors text-sm">
            Home
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
          <button onClick={handleBack} className="text-stone-500 hover:text-amber-600 transition-colors text-sm">
            Trainings
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
          <span className="text-stone-900 font-semibold text-sm truncate max-w-[200px] sm:max-w-xs">
            {training.title}
          </span>
        </div>
      </div>

      {/* ── Hero banner ───────────────────────────────────── */}
      <div className="relative h-72 md:h-96 overflow-hidden">
        <img
          src={training.image}
          alt={training.title}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/85 via-stone-900/40 to-transparent" />

        {/* Badges */}
        <div className="absolute top-6 left-6 flex items-center gap-3">
          <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-gradient-to-r ${training.levelColor} text-white shadow-lg`}>
            {training.level}
          </span>
          <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg ${
            isUpcoming ? 'bg-emerald-500 text-white' : 'bg-stone-700 text-stone-300'
          }`}>
            {training.status}
          </span>
        </div>

        {/* Title over banner */}
        <div className="absolute bottom-0 left-0 right-0 px-6 pb-8 max-w-6xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-3xl md:text-5xl font-black text-white leading-tight drop-shadow-xl"
          >
            {training.title}
          </motion.h1>
        </div>
      </div>

      {/* ── Page body ─────────────────────────────────────── */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* ── LEFT / MAIN COLUMN ─────────────────────────── */}
        <div className="lg:col-span-2 space-y-8">

          {/* Description */}
          <Section>
            <SectionTitle icon={<ClipboardList className="w-5 h-5" />}>About This Training</SectionTitle>
            <p className="text-stone-600 leading-relaxed text-[1.05rem]">{training.description}</p>
          </Section>

          {/* Schedule / Programme */}
          <Section>
            <SectionTitle icon={<Clock className="w-5 h-5" />}>Schedule & Programme</SectionTitle>
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-[22px] top-2 bottom-2 w-px bg-gradient-to-b from-amber-300 via-amber-200 to-transparent" />

              <div className="space-y-0">
                {training.schedule.map((item, i) => (
                  <motion.div
                    key={i}
                    custom={i}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeUp}
                    className="flex gap-5 group"
                  >
                    {/* Timeline dot */}
                    <div className="relative flex-shrink-0 flex flex-col items-center">
                      <div className="w-11 h-11 rounded-full bg-gradient-to-br from-amber-400 to-amber-500 flex items-center justify-center shadow-md group-hover:scale-110 transition-transform z-10">
                        <span className="text-xs font-bold text-white">{String(i + 1).padStart(2, '0')}</span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="pb-7 flex-1">
                      <div className="bg-stone-50 border border-stone-100 rounded-2xl p-5 hover:shadow-md hover:border-amber-200 transition-all duration-200 group-hover:-translate-y-0.5">
                        <div className="flex flex-wrap items-center gap-3 mb-2">
                          <span className="text-xs font-bold text-amber-600 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-full">
                            {item.time}
                          </span>
                          <h3 className="font-bold text-stone-900">{item.title}</h3>
                        </div>
                        <p className="text-stone-500 text-sm leading-relaxed mb-4">{item.description}</p>
                        {item.instructor && (
                          <div className="flex items-center gap-2 pt-4 border-t border-stone-100/80">
                            <div className="w-7 h-7 rounded-full bg-amber-100 flex items-center justify-center shrink-0">
                              <User className="w-3.5 h-3.5 text-amber-600" />
                            </div>
                            <div className="text-xs text-stone-600">
                              <span className="font-bold text-stone-800">{item.instructor}</span>{' '}
                              <span className="text-stone-400">• Session Instructor</span>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </Section>

          {/* Materials */}
          <Section>
            <SectionTitle icon={<FileText className="w-5 h-5" />}>Training Materials</SectionTitle>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {training.materials.map((mat, i) => (
                <motion.a
                  key={i}
                  href={mat.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  whileHover={{ y: -3 }}
                  className={`group flex items-center gap-4 p-4 rounded-2xl border transition-all duration-200 hover:text-white hover:shadow-lg ${materialColor(mat.type)}`}
                >
                  <div className="w-10 h-10 rounded-xl bg-white/60 group-hover:bg-white/20 flex items-center justify-center shrink-0 transition-colors">
                    {materialIcon(mat.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-sm truncate">{mat.name}</div>
                    <div className="text-xs opacity-70 mt-0.5">{mat.type} File</div>
                  </div>
                  <Download className="w-4 h-4 opacity-60 group-hover:opacity-100 shrink-0" />
                </motion.a>
              ))}
            </div>
          </Section>

          {/* Gallery */}
          <Section>
            <SectionTitle icon={<Image className="w-5 h-5" />}>Photo Gallery</SectionTitle>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
              {training.galleryImages.map((img, i) => (
                <motion.button
                  key={i}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  onClick={() => setActiveGalleryIdx(i)}
                  className="group relative rounded-2xl overflow-hidden aspect-square cursor-zoom-in"
                >
                  <img
                    src={img.src}
                    alt={img.caption}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-stone-900/0 group-hover:bg-stone-900/50 transition-colors duration-300 flex items-end">
                    <p className="text-white text-xs font-semibold p-2 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                      {img.caption}
                    </p>
                  </div>
                </motion.button>
              ))}
            </div>
            <a
              href={training.galleryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-stone-100 hover:bg-amber-100 border border-stone-200 hover:border-amber-300 text-stone-700 hover:text-amber-700 px-5 py-3 rounded-xl font-semibold text-sm transition-all duration-200"
            >
              <Image className="w-4 h-4" />
              View All Photos on Drive
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </Section>
        </div>

        {/* ── RIGHT / SIDEBAR ────────────────────────────── */}
        <div className="space-y-6">

          {/* Quick info card */}
          <Section className="!p-6">
            <h3 className="font-bold text-stone-900 mb-5 text-base">Quick Info</h3>
            <ul className="space-y-4">
              {[
                { icon: <Calendar className="w-4 h-4 text-amber-500" />, label: 'Date', value: training.date },
                { icon: <Clock className="w-4 h-4 text-amber-500" />, label: 'Time', value: training.time },
                { icon: <MapPin className="w-4 h-4 text-amber-500" />, label: 'Location', value: training.location },
                { icon: <Users className="w-4 h-4 text-amber-500" />, label: 'Max Participants', value: `${training.maxParticipants} people` },
              ].map(({ icon, label, value }) => (
                <li key={label} className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-amber-50 border border-amber-100 flex items-center justify-center shrink-0">
                    {icon}
                  </div>
                  <div>
                    <div className="text-xs text-stone-400 font-medium">{label}</div>
                    <div className="text-stone-800 font-semibold text-sm">{value}</div>
                  </div>
                </li>
              ))}
            </ul>

            {/* Seats remaining */}
            {isUpcoming && (
              <div className="mt-5 pt-5 border-t border-stone-100">
                <div className="flex justify-between text-sm font-semibold mb-2">
                  <span className="text-stone-600">Seats filled</span>
                  <span className={`${training.seats <= 5 ? 'text-red-500' : 'text-emerald-600'}`}>
                    {training.seats} left
                  </span>
                </div>
                <div className="h-2 bg-stone-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${seatsPercent}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    className={`h-full rounded-full ${seatsPercent >= 80 ? 'bg-red-400' : 'bg-emerald-400'}`}
                  />
                </div>
                <p className="text-xs text-stone-400 mt-1.5">{seatsPercent}% of seats reserved</p>
              </div>
            )}
          </Section>

          {/* Register CTA */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className={`rounded-3xl p-6 shadow-xl ${
              isUpcoming 
                ? 'bg-gradient-to-br from-emerald-500 to-teal-600 shadow-emerald-500/20 text-white' 
                : 'bg-stone-100 border border-stone-200'
            }`}
          >
            {isUpcoming ? (
              <CheckCircle2 className="w-8 h-8 text-white/80 mb-3" />
            ) : (
              <XCircle className="w-8 h-8 text-stone-400 mb-3" />
            )}
            <h3 className={`font-black text-lg mb-1 ${isUpcoming ? 'text-white' : 'text-stone-900'}`}>
              {isUpcoming ? 'Ready to Join?' : 'Registration Closed'}
            </h3>
            <p className={`text-sm mb-5 leading-relaxed ${isUpcoming ? 'text-emerald-100' : 'text-stone-500'}`}>
              {isUpcoming 
                ? `Secure your spot now — only ${training.seats} seats remaining for this training.`
                : 'This training session has already been completed and is no longer accepting new participants.'}
            </p>

            {isUpcoming ? (
              <a
                href={training.formUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full bg-white text-emerald-700 hover:bg-emerald-50 px-5 py-3.5 rounded-2xl font-bold text-sm transition-all hover:shadow-lg hover:-translate-y-0.5"
              >
                Register Now
                <ExternalLink className="w-4 h-4" />
              </a>
            ) : (
              <button
                disabled
                className="flex items-center justify-center gap-2 w-full bg-stone-200 text-stone-400 px-5 py-3.5 rounded-2xl font-bold text-sm cursor-not-allowed"
              >
                Registration Closed
              </button>
            )}
          </motion.div>

          {/* Certificate Preview / CTA */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className={`rounded-3xl p-6 shadow-xl ${
              isUpcoming 
                ? 'bg-white border border-stone-200 shadow-stone-200/50' 
                : 'bg-gradient-to-br from-amber-500 to-yellow-400 shadow-amber-400/25'
            }`}
          >
            <div className="flex items-center gap-3 mb-3">
              <Award className={`w-8 h-8 ${isUpcoming ? 'text-amber-500' : 'text-white/80'}`} />
              <h3 className="font-black text-lg text-stone-900">
                Certificate of Completion
              </h3>
            </div>
            
            <p className={`text-sm mb-5 leading-relaxed ${isUpcoming ? 'text-stone-500' : 'text-stone-800'}`}>
              A verified certificate from DMMMSU-NARTDI awarded to participants who successfully complete the training requirements.
            </p>
            
            <div className={`w-full p-2 rounded-2xl mb-5 ${isUpcoming ? 'bg-stone-50 border border-stone-100' : 'bg-white/20 shadow-inner'}`}>
              <img src={certUrl} alt="Sample Certificate" className={`w-full h-auto rounded-xl object-contain shadow-sm ${!isUpcoming ? 'border border-white/20' : ''}`} />
            </div>

            {!isUpcoming && (
              <a
                href={training.certificateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full bg-stone-900 text-white hover:bg-stone-800 px-5 py-3.5 rounded-2xl font-bold text-sm transition-all hover:shadow-lg hover:-translate-y-0.5"
              >
                <Download className="w-4 h-4" />
                Download Certificate
              </a>
            )}
          </motion.div>

          {/* Share & Back */}
          <div className="flex gap-3">
            <button
              onClick={handleBack}
              className="flex-1 flex items-center justify-center gap-2 bg-white border border-stone-200 text-stone-600 hover:border-stone-300 hover:bg-stone-50 px-4 py-3 rounded-2xl font-semibold text-sm transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              All Trainings
            </button>
          </div>
        </div>
      </div>

      {/* ── Lightbox ──────────────────────────────────────── */}
      {activeGalleryIdx !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setActiveGalleryIdx(null)}
          className="fixed inset-0 z-50 bg-stone-950/90 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="relative max-w-3xl w-full" onClick={(e) => e.stopPropagation()}>
            <img
              src={training.galleryImages[activeGalleryIdx].src}
              alt={training.galleryImages[activeGalleryIdx].caption}
              className="w-full rounded-3xl shadow-2xl"
              referrerPolicy="no-referrer"
            />
            <p className="text-white/80 text-center mt-4 font-medium">
              {training.galleryImages[activeGalleryIdx].caption}
            </p>
            {/* Prev / Next */}
            <div className="absolute inset-y-0 left-0 right-0 flex items-center justify-between px-4 pointer-events-none">
              {activeGalleryIdx > 0 && (
                <button
                  onClick={() => setActiveGalleryIdx(activeGalleryIdx - 1)}
                  className="pointer-events-auto w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur text-white flex items-center justify-center transition"
                >
                  ‹
                </button>
              )}
              {activeGalleryIdx < training.galleryImages.length - 1 && (
                <button
                  onClick={() => setActiveGalleryIdx(activeGalleryIdx + 1)}
                  className="pointer-events-auto ml-auto w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur text-white flex items-center justify-center transition"
                >
                  ›
                </button>
              )}
            </div>
            <button
              onClick={() => setActiveGalleryIdx(null)}
              className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 text-white text-lg flex items-center justify-center transition"
            >
              ×
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
