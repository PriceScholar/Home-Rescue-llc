import React from 'react';
import { Phone, Mail, ChevronRight, BadgeCheck, MapPin, ShieldCheck } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useBooking } from '../components/BookingModal';
import { trackPhoneConversion } from '../utils/trackConversion';
import { emirates } from './ServiceAdditions';

export const ServiceFooter = () => {
  const { openLicense, openBooking } = useBooking();
  const location = useLocation();

  const isAcOrPlumbingPath =
    location.pathname.includes('ac-') ||
    location.pathname.includes('-ac') ||
    location.pathname.includes('plumbing-') ||
    location.pathname.includes('drain') ||
    location.pathname.includes('leak') ||
    location.pathname.includes('pipe');

  const socialLinks = [

    { Icon: Mail, href: 'mailto:info@homerescue.ae' }
  ];

  return (
    <footer className="bg-brand-navy text-white pt-10 pb-8 px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 mb-16">

          {/* Column 1: Info */}
          <div className="space-y-8 lg:col-span-1">
            <div className="flex flex-col">
              <div className="flex items-center gap-3">
                 <div className="w-10 h-10 bg-brand-gold rounded-lg flex items-center justify-center border-2 border-white/20">
                   <span className="text-brand-navy font-black text-xl">H</span>
                 </div>
                 <span className="text-2xl font-serif font-black text-white leading-none">HOME RESCUE</span>
              </div>
              <span className="text-[11px] text-brand-gold font-black tracking-[0.3em] mt-2 ml-1">TECHNICAL SERVICES</span>
            </div>
            <p className="text-gray-400 text-[13px] leading-relaxed font-medium opacity-80">
              Professional technical services and property maintenance for residential, commercial and hospitality clients across the UAE.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((item, i) => (
                <a key={i} href={item.href} className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-gold hover:border-brand-gold transition-all text-white hover:text-brand-navy group">
                  <item.Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Our Services */}
          <div className="lg:pl-8">
            <h3 className="text-md font-serif font-black mb-8 text-brand-gold uppercase tracking-widest leading-none">Services</h3>
            <ul className="space-y-3.5 text-[13px] text-gray-400">
              {[
                { name: 'Painting Services', id: 'paint-work' },
                { name: 'AC Repair & Maintenance', id: 'ac-maintenance' },
                { name: 'Plumbing Services', id: 'plumbing-services' },
                { name: 'Electrical Services', id: 'electrical-services' },
                { name: 'Ceiling & Gypsum Works', id: 'ceiling-work' },
                { name: 'Handyman Services', id: 'handyman-more' },
                { name: 'Lighting Works', id: 'lighting-work' },
                { name: 'Home General Maintenance', id: 'home-general-maintenance' },
                { name: 'Wooden Work', id: 'wooden-work' },
                { name: 'Tiles, Stone & Outdoor Works', id: 'tile-wooden' },
                { name: 'Renovation & Remodeling', id: 'renovation-remodeling' }
              ].map((s) => (
                <li key={s.id} className="group">
                  <Link to={`/services/${s.id}`} className="hover:text-white transition-all flex items-center gap-2.5 font-bold">
                    <ChevronRight className="w-3.5 h-3.5 text-brand-gold/50 group-hover:text-brand-gold group-hover:translate-x-1 transition-all" /> {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div className="lg:pl-4">
            <h3 className="text-md font-serif font-black mb-8 text-brand-gold uppercase tracking-widest leading-none">Quick Links</h3>
            <ul className="space-y-3.5 text-[13px] text-gray-400">
              {[
                { name: 'Home', path: '/' },
                { name: 'About', path: '/about' },
                { name: 'Portfolio', path: '/portfolio' },
                { name: 'Credentials', path: '/credentials' },
                { name: 'Blog', path: '/blog' },
                { name: 'Contact', path: '/contact' }
              ].map((link) => (
                <li key={link.name} className="group">
                  <Link to={link.path} className="hover:text-white transition-all flex items-center gap-2.5 font-bold">
                    <ChevronRight className="w-3.5 h-3.5 text-brand-gold/50 group-hover:text-brand-gold group-hover:translate-x-1 transition-all" /> {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Us */}
          <div className="space-y-6 lg:pl-4">
            <h3 className="text-md font-serif font-black mb-6 lg:mb-8 text-brand-gold uppercase tracking-widest leading-none">Contact Us</h3>
            <div className="space-y-4 md:space-y-5">
              <a
                href="tel:+971524524295"
                onClick={() => trackPhoneConversion('Footer Phone')}
                data-gtm-label="Footer Phone"
                className="flex items-center gap-4 group"
              >
                <div className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center text-brand-gold group-hover:bg-brand-gold group-hover:text-brand-navy transition-all">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] text-gray-500 font-bold uppercase tracking-widest">Call Us</div>
                  <div className="font-bold text-white text-sm">+971 52 452 4295</div>
                </div>
              </a>
              <a href="mailto:info@homerescue.ae" className="flex items-center gap-4 group">
                <div className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center text-brand-gold group-hover:bg-brand-gold group-hover:text-brand-navy transition-all">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] text-gray-500 font-bold uppercase tracking-widest">Email Address</div>
                  <div className="font-bold text-white text-sm">info@homerescue.ae</div>
                </div>
              </a>
              <div className="flex items-center gap-4">
                <div className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center text-brand-gold">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] text-gray-500 font-bold uppercase tracking-widest">Office Location</div>
                  <div className="font-bold text-white text-sm">Al Nahda 1, Dubai, UAE</div>
                </div>
              </div>
            </div>
            <button
              onClick={() => openBooking(undefined, isAcOrPlumbingPath)}
              data-gtm-label={isAcOrPlumbingPath ? "Book Now - Footer" : "Book Free Inspection - Footer"}
              className="w-full bg-white text-brand-navy py-4 rounded-xl font-black text-[11px] uppercase tracking-[0.2em] hover:bg-brand-gold transition-all shadow-xl active:scale-95 cursor-pointer"
            >
              {isAcOrPlumbingPath ? "Book Now" : "Book Free Inspection"}
            </button>
          </div>

          {/* Column 5: License */}
          <div className="space-y-8 lg:border-l lg:border-white/10 lg:pl-10">
            <h3 className="text-md font-serif font-black mb-8 text-brand-gold uppercase tracking-widest leading-none">Dubai Licensed</h3>
            <div className="space-y-6">
              <div className="space-y-2 opacity-80">
                <div className="text-gray-400 text-xs leading-relaxed">
                  License No: <span className="text-white font-bold">1191464</span>
                </div>
                <div className="text-gray-300 text-[11px] leading-relaxed font-bold uppercase tracking-wider">
                  Dubai Economy & Tourism (DET) <br /> Verified & Active
                </div>
              </div>
              <button
                onClick={openLicense}
                className="w-full border border-white/20 text-white py-4 rounded-xl font-black text-[11px] uppercase tracking-[0.2em] hover:bg-white hover:text-brand-navy transition-all active:scale-95"
              >
                View License
              </button>
              <div className="pt-4 flex items-center gap-4">
                <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center border border-white/10 shrink-0">
                   <ShieldCheck className="w-6 h-6 text-brand-gold" />
                </div>
                <div className="space-y-0.5">
                  <div className="text-[11px] text-white font-black uppercase tracking-widest leading-none">Status</div>
                  <div className="text-[11px] text-brand-gold font-bold uppercase tracking-widest">Fully Compliant</div>
                  <div className="flex gap-1 pt-1">
                    <div className="w-10 h-1.5 bg-brand-gold/30 rounded-full" />
                    <div className="w-4 h-1.5 bg-brand-gold/30 rounded-full" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="svc-foot" id="service-locations">
          <b>Locations</b>
          {emirates.map(area => <span key={area}>{area}</span>)}
        </div>
        <div className="svc-foot">
          <b>Legal</b>
          <Link to="/contact">Privacy Policy and Terms &amp; Conditions enquiries</Link>
          <a href="/sitemap.xml">Sitemap</a>
        </div>
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[11px] font-bold text-gray-500 uppercase tracking-widest">
          <p>© {new Date().getFullYear()} Home Rescue Technical Services. All Rights Reserved.</p>
          <div className="flex gap-6">

             <a href="/sitemap.xml" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );

};
