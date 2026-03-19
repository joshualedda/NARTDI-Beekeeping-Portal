import { useState, useEffect, type MouseEvent } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import logoUrl from '../assets/images/logo.png';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('home');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/', id: 'home', isRoute: true },
    { name: 'Trainings', href: '/trainings', id: 'trainings', isRoute: true },
    { name: 'About', href: '/#about', id: 'about', isRoute: true },
    { name: 'Contact', href: '/#contact', id: 'contact', isRoute: true },
    { name: 'Login', href: '/auth/login', id: 'login', isRoute: true },
    { name: 'Register', href: '/auth/register', id: 'register', isRoute: true },
  ];

  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, link: typeof navLinks[0]) => {
    setActiveLink(link.id);
    if (link.isRoute) {
      if (link.href.startsWith('/#') && location.pathname !== '/') {
        // Navigate to home then scroll
        e.preventDefault();
        navigate('/');
        setTimeout(() => {
          const id = link.href.split('#')[1];
          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else if (link.href.startsWith('/#') && location.pathname === '/') {
        // Just scroll
        e.preventDefault();
        const id = link.href.split('#')[1];
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
        isScrolled
          ? 'bg-white/70 backdrop-blur-2xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] border-white/50 py-3.5'
          : 'bg-gradient-to-b from-stone-900/60 to-transparent border-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className={`w-9 h-9 rounded-xl overflow-hidden flex items-center justify-center bg-white transition-all duration-300 group-hover:scale-110`}>
              <img src={logoUrl} alt="NARTDI Logo" className="w-full h-full object-contain" />
            </div>
            <span className={`font-extrabold text-lg tracking-tight transition-colors duration-300 ${
              isScrolled ? 'text-stone-900' : 'text-white'
            }`}>
              NARTDI
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                onClick={(e) => handleNavClick(e, link)}
                className={`relative px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-200
                  ${isScrolled
                    ? activeLink === link.id
                      ? 'text-amber-600'
                      : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
                    : activeLink === link.id
                    ? 'text-amber-300'
                    : 'text-stone-200 hover:text-white hover:bg-white/10'}
                `}
              >
                {link.name}
                {activeLink === link.id && (
                  <motion.div
                    layoutId="nav-indicator"
                    className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${
                      isScrolled ? 'bg-amber-500' : 'bg-amber-400'
                    }`}
                  />
                )}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/trainings"
              className="relative overflow-hidden group bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-yellow-300 text-stone-900 px-6 py-2.5 rounded-2xl font-bold text-sm transition-all duration-300 shadow-xl shadow-amber-500/20 hover:shadow-amber-400/40 hover:-translate-y-0.5 hover:scale-105 ring-1 ring-amber-400/50"
            >
              <span className="relative z-10 flex items-center gap-1.5">
                All Trainings <span className="group-hover:translate-x-1 transition-transform inline-block">→</span>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:animate-shimmer" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className={`md:hidden p-2 rounded-lg transition-colors ${
              isScrolled ? 'text-stone-800 hover:bg-stone-100' : 'text-white hover:bg-white/10'
            }`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <AnimatePresence mode="wait">
              {isMobileMenuOpen ? (
                <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
                  <X className="w-6 h-6" />
                </motion.div>
              ) : (
                <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
                  <Menu className="w-6 h-6" />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="md:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-xl shadow-2xl border-b border-stone-100"
          >
            <div className="max-w-7xl mx-auto px-4 py-4 space-y-1">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    to={link.href}
                    onClick={(e) => { setIsMobileMenuOpen(false); handleNavClick(e, link); }}
                    className="flex items-center gap-3 px-4 py-3.5 text-stone-800 font-semibold hover:bg-amber-50 hover:text-amber-700 rounded-xl transition-colors"
                  >
                    <span className="text-lg">{['🏠', '📅', 'ℹ️', '📬'][['home','trainings','about','contact'].indexOf(link.id)]}</span>
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <div className="pt-3 pb-2 px-4">
                <Link
                  to="/trainings"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block w-full text-center bg-amber-500 hover:bg-amber-400 text-stone-900 px-5 py-3.5 rounded-xl font-bold transition-all shadow-lg shadow-amber-500/20"
                >
                  All Trainings →
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
