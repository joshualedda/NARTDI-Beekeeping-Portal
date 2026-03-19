import { Facebook, Youtube, Globe, Mail, MapPin, ArrowRight } from 'lucide-react';
import logoUrl from '../assets/images/logo.png';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-stone-950 text-stone-400 relative overflow-hidden">
      {/* Top CTA Strip */}
      <div className="bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl md:text-3xl font-black text-stone-900 mb-1">
              Ready to Start Your Beekeeping Journey?
            </h3>
            <p className="text-stone-800/80 font-medium">
              Limited seats available — reserve your spot today.
            </p>
          </div>
          <a
            href="#trainings"
            className="group flex items-center gap-2 bg-stone-900 hover:bg-stone-800 text-white px-7 py-4 rounded-2xl font-bold text-sm transition-all shadow-xl hover:shadow-2xl hover:-translate-y-0.5 whitespace-nowrap"
          >
            View Available Trainings
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>

      {/* Main footer body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-12">
          {/* Brand column */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl overflow-hidden bg-white flex items-center justify-center">
                <img src={logoUrl} alt="NARTDI Logo" className="w-full h-full object-contain p-1" />
              </div>
              <span className="font-extrabold text-2xl text-white tracking-tight">
                NARTDI
              </span>
            </div>
            <p className="text-stone-500 leading-relaxed mb-6 max-w-xs">
              Dedicated to promoting sustainable apiculture through hands-on education, community building, and expert-led training programs.
            </p>
            <div className="flex gap-3">
              {[
                { icon: Facebook, label: 'Facebook', href: 'https://www.facebook.com/apimonitor/' },
                { icon: Youtube,  label: 'YouTube',  href: 'https://www.youtube.com/@nartdidmmmsu8550' },
                { icon: Globe,    label: 'Website',  href: 'https://www.dmmmsu.edu.ph/national-apiculture-research-training-and-development-institute-nartdi/' },
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 rounded-xl bg-stone-900 border border-stone-800 flex items-center justify-center text-stone-500 hover:bg-amber-500 hover:text-stone-900 hover:border-amber-500 hover:-translate-y-0.5 transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2">
            <h4 className="text-white font-bold text-base mb-5">Explore</h4>
            <ul className="space-y-3">
              {[
                { label: 'Home', href: '#home' },
                { label: 'Trainings', href: '#trainings' },
                { label: 'About Us', href: '#about' },
                { label: 'Gallery', href: '#' },
                { label: 'Contact', href: '#contact' },
              ].map(({ label, href }) => (
                <li key={label}>
                  <a href={href} className="text-stone-500 hover:text-amber-400 transition-colors text-sm font-medium hover:translate-x-1 inline-block transition-transform">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div className="md:col-span-3">
            <h4 className="text-white font-bold text-base mb-5">Programs</h4>
            <ul className="space-y-3">
              {[
                'Beginner Beekeeping',
                'Advanced Hive Management',
                'Honey Extraction',
                'Queen Rearing',
                'Beeswax Crafting',
                'Pest Management',
              ].map((item) => (
                <li key={item}>
                  <a href="#trainings" className="text-stone-500 hover:text-amber-400 transition-colors text-sm font-medium">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-3">
            <h4 className="text-white font-bold text-base mb-5">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-stone-900 border border-stone-800 flex items-center justify-center shrink-0 mt-0.5">
                  <Mail className="w-4 h-4 text-amber-500" />
                </div>
                <div>
                  <div className="text-xs text-stone-600 mb-0.5">Email</div>
                  <a href="mailto:nartdi@dmmmsu.edu.ph" className="text-stone-400 hover:text-amber-400 transition-colors text-sm font-medium">
                    nartdi@dmmmsu.edu.ph
                  </a>
                </div>
              </li>
              
              <li className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-stone-900 border border-stone-800 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4 text-amber-500" />
                </div>
                <div>
                  <div className="text-xs text-stone-600 mb-0.5">Address</div>
                  <p className="text-stone-400 text-sm font-medium">
                    DMMMSU-NLUC, NARTDI,<br />
                    Sapilang, Bacnotan, La Union.
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-stone-900 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-stone-600 text-sm">
            © {year} NARTDI. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-stone-600">
            <a href="#" className="hover:text-stone-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-stone-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-stone-400 transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
