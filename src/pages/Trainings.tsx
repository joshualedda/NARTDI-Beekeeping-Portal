import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import {
  Search,
  Calendar,
  MapPin,
  Clock,
  ArrowRight,
  Filter,
  LayoutGrid,
  List as ListIcon,
  ChevronDown,
} from 'lucide-react';
import { trainingsData, type Training } from '../data/trainings';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function TrainingsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Upcoming' | 'Completed'>('All');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Filter and Sort Logic
  const filteredTrainings = useMemo(() => {
    return trainingsData
      .filter((training) => {
        const matchesSearch =
          training.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          training.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
          training.description.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'All' || training.status === statusFilter;
        return matchesSearch && matchesStatus;
      })
      .sort((a, b) => {
        const dateA = new Date(a.date).getTime();
        const dateB = new Date(b.date).getTime();
        return sortOrder === 'asc' ? dateA - dateB : dateB - dateA;
      });
  }, [searchTerm, statusFilter, sortOrder]);

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col font-sans antialiased text-stone-900">
      {/* ── Navbar (using the same Navbar as landing, but keeping it fixed/scrolled is handled inside Navbar) ── */}
      <div className="bg-stone-900 pb-20">
        <Navbar />
      </div>

      <main className="flex-grow">
        {/* ── Header ── */}
        <section className="bg-stone-900 text-white pt-12 pb-24 relative overflow-hidden">
          {/* Decorative Background */}
          <div
            className="absolute inset-0 opacity-[0.03] pointer-events-none"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='44' height='76' viewBox='0 0 44 76' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M22 19L0 31.5v25L22 69l22-12.5v-25L22 19zM0 69l22 12.5L44 69v-25L22 31.5 0 44v25z' fill='%23fff' fill-rule='evenodd'/%3E%3C/svg%3E")`,
              backgroundSize: '40px 69px',
            }}
          />
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-black mb-6 tracking-tight"
            >
              All <span className="text-amber-400">Trainings</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-lg md:text-xl text-stone-400 max-w-2xl mx-auto font-medium"
            >
              Browse past and upcoming beekeeping trainings, explore details, and register for your next learning experience.
            </motion.p>
          </div>
        </section>

        {/* ── Search & Filter Bar ── */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20 mb-12">
          <div className="bg-white rounded-2xl shadow-xl shadow-stone-200/50 p-4 border border-stone-100 flex flex-col lg:flex-row gap-4">
            
            {/* Search */}
            <div className="relative flex-grow">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-stone-400" />
              </div>
              <input
                type="text"
                placeholder="Search by title, location, or keyword..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white transition-all text-sm font-medium"
              />
            </div>

            {/* Filters */}
            <div className="flex flex-wrap lg:flex-nowrap gap-3">
              {/* Status Filter */}
              <div className="relative shrink-0">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Filter className="h-4 w-4 text-stone-400" />
                </div>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as any)}
                  className="pl-9 pr-8 py-3 bg-stone-50 border border-stone-200 rounded-xl appearance-none focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium text-sm text-stone-700 cursor-pointer min-w-[140px]"
                >
                  <option value="All">All Statuses</option>
                  <option value="Upcoming">Upcoming</option>
                  <option value="Completed">Completed</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400 pointer-events-none" />
              </div>

              {/* Sort Order */}
              <div className="relative shrink-0">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Calendar className="h-4 w-4 text-stone-400" />
                </div>
                <select
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value as any)}
                  className="pl-9 pr-8 py-3 bg-stone-50 border border-stone-200 rounded-xl appearance-none focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium text-sm text-stone-700 cursor-pointer min-w-[150px]"
                >
                  <option value="asc">Date: Ascending</option>
                  <option value="desc">Date: Descending</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400 pointer-events-none" />
              </div>

              {/* View Toggle */}
              <div className="flex bg-stone-100 p-1 rounded-xl shrink-0">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-white shadow-sm text-amber-600' : 'text-stone-500 hover:text-stone-700'}`}
                  aria-label="Grid View"
                >
                  <LayoutGrid className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-white shadow-sm text-amber-600' : 'text-stone-500 hover:text-stone-700'}`}
                  aria-label="List View"
                >
                  <ListIcon className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ── Main Content ── */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32">
          
          {filteredTrainings.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-16 h-16 bg-stone-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-stone-400" />
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-2">No trainings found</h3>
              <p className="text-stone-500">Try adjusting your search criteria or filters.</p>
              <button 
                onClick={() => { setSearchTerm(''); setStatusFilter('All'); }}
                className="mt-6 text-amber-600 font-semibold hover:text-amber-700 underline underline-offset-4"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={viewMode}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: 'easeInOut' }}
                className={
                  viewMode === 'grid'
                    ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'
                    : 'flex flex-col gap-6'
                }
              >
                {filteredTrainings.map((training, i) => (
                  <motion.div
                    key={training.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.04, duration: 0.3, ease: 'easeOut' }}
                  >
                    <TrainingCard training={training} viewMode={viewMode} />
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          )}

        </section>

      </main>

      <Footer />
    </div>
  );
}

function TrainingCard({ training, viewMode }: { key?: number | string, training: Training; viewMode: 'grid' | 'list' }) {
  const isUpcoming = training.status === 'Upcoming';
  
  if (viewMode === 'list') {
    return (
      <motion.div
        layout
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.2 }}
        className="group bg-white rounded-2xl border border-stone-200 shadow-sm hover:shadow-xl hover:border-stone-300 transition-all duration-300 p-4 sm:p-6 flex flex-col md:flex-row gap-6 relative overflow-hidden"
      >
        {/* Left Image */}
        <div className="w-full md:w-64 shrink-0 h-48 md:h-full relative rounded-xl overflow-hidden">
          <img src={training.image} alt={training.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          <div className="absolute inset-0 bg-stone-900/20 group-hover:bg-transparent transition-colors duration-300" />
          <div className="absolute top-3 left-3 flex gap-2">
             <span className={`px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wider bg-white shadow-md text-stone-800`}>
              {training.level}
            </span>
          </div>
        </div>

        {/* Right Content */}
        <div className="flex-grow flex flex-col justify-center">
          <div className="flex items-start justify-between mb-2">
            <div>
              <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3 shadow-sm ${
                isUpcoming ? 'bg-emerald-100 text-emerald-700 border border-emerald-200' : 'bg-stone-100 text-stone-600 border border-stone-200'
              }`}>
                {training.status}
              </span>
              <h3 className="text-2xl font-bold text-stone-900 mb-2 group-hover:text-amber-600 transition-colors">
                {training.title}
              </h3>
            </div>
          </div>
          
          <p className="text-stone-500 text-sm mb-5 line-clamp-2 md:line-clamp-none max-w-2xl">
            {training.description}
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mb-6">
            <div className="flex items-center gap-2 text-stone-600 text-sm font-medium">
              <Calendar className="w-4 h-4 text-amber-500" /> {training.date}
            </div>
            <div className="flex items-center gap-2 text-stone-600 text-sm font-medium">
              <MapPin className="w-4 h-4 text-amber-500" /> {training.location}
            </div>
            <div className="flex items-center gap-2 text-stone-600 text-sm font-medium">
              <Clock className="w-4 h-4 text-amber-500" /> {training.time}
            </div>
          </div>

          <div>
             <Link
                to={`/trainings/${training.slug}`}
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm transition-all shadow-sm ${
                  isUpcoming 
                    ? 'bg-stone-900 text-white hover:bg-emerald-600 hover:shadow-emerald-500/20'
                    : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-50'
                }`}
              >
                {isUpcoming ? 'Register / View Details' : 'View Materials & Certificates'}
                <ArrowRight className="w-4 h-4" />
              </Link>
          </div>
        </div>
      </motion.div>
    );
  }

  // Grid Mode
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.2 }}
      className="group bg-white rounded-3xl overflow-hidden shadow-sm border border-stone-200 hover:shadow-xl hover:border-stone-300 transition-all duration-300 flex flex-col"
    >
      <div className="relative h-56 overflow-hidden">
        <img
          src={training.image}
          alt={training.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-stone-900/20 to-transparent" />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 right-4 flex items-start justify-between">
          <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white shadow-lg text-stone-800`}>
            {training.level}
          </span>
          <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg border backdrop-blur-md ${
            isUpcoming
              ? 'bg-emerald-500/90 text-white border-emerald-400'
              : 'bg-stone-800/80 text-stone-200 border-stone-700'
          }`}>
            {training.status}
          </span>
        </div>

        {/* Info overlay bottom */}
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="text-xl font-bold text-white mb-2 line-clamp-1 group-hover:text-amber-400 transition-colors">
            {training.title}
          </h3>
          <div className="flex items-center gap-3 text-stone-300 text-xs font-medium">
             <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-amber-400" /> {training.date}</span>
             <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-amber-400" /> {training.location}</span>
          </div>
        </div>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <p className="text-stone-500 text-sm leading-relaxed mb-6 line-clamp-3">
          {training.description}
        </p>
        
        <div className="mt-auto">
          <Link
            to={`/trainings/${training.slug}`}
            className={`w-full py-3.5 rounded-xl font-bold text-sm transition-all duration-300 flex items-center justify-center gap-2 shadow-sm ${
              isUpcoming
                ? 'bg-stone-900 text-white hover:bg-emerald-600 hover:shadow-emerald-500/20'
                : 'bg-stone-100 text-stone-600 hover:bg-stone-200 border border-stone-200'
            }`}
          >
            {isUpcoming ? 'View Details' : 'View Recap'}
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
