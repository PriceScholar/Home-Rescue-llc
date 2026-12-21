import React from 'react';
import {Helmet} from 'react-helmet-async';
import {motion} from 'motion/react';
import {TopBar, Navbar, Footer} from './components/Navigation';
import {useBooking} from './components/BookingModal';
import {
  ShieldCheck, 
  Clock, 
  Award, 
  MapPin,
  Phone,
  MessageCircle,
  ArrowRight,
  Building2,
  Users,
} from 'lucide-react';
import {Link} from 'react-router-dom';
import {cn} from './lib/utils';
import { serviceCategories } from './data/servicesData';
import { trackWhatsAppConversion, trackPhoneConversion } from './utils/trackConversion';
import './Home.css';

const banners = [
  { title: "Professional Technical Services for", accent: "Every Property", text: "Reliable technical solutions for homes, villas, hotels, and commercial properties across the UAE." },
  { title: "Repairs and Upkeep for", accent: "Your Villa", text: "Painting, AC, plumbing, electrical and renovation work for villas and townhouses." },
  { title: "Serving All", accent: "Seven Emirates", text: "Based in Al Nahda 1, Dubai, working with homes and businesses across the UAE." },
  { title: "Renovation and", accent: "Interior Work", text: "Kitchen redesign, washroom remodeling, ceilings, tiling and joinery from one team." },
];

const homeServices = [
  { id: "paint-work", title: "Painting Services", subtitle: "Interior and exterior painting solutions", icon: "fa-solid fa-paint-roller" },
  { id: "ac-maintenance", title: "AC Repair & Maintenance", subtitle: "Repair, installation and maintenance for every AC type", icon: "fa-solid fa-snowflake" },
  { id: "plumbing-services", title: "Plumbing Services", subtitle: "Installation, repair and maintenance", icon: "fa-solid fa-droplet" },
  { id: "electrical-services", title: "Electrical Services", subtitle: "Wiring, installation and electrical solutions", icon: "fa-solid fa-bolt" },
  { id: "ceiling-work", title: "Ceiling & Gypsum Works", subtitle: "Gypsum, POP and false ceiling solutions", icon: "fa-solid fa-layer-group" },
  { id: "handyman-more", title: "Handyman Services", subtitle: "Home repair and installation work", icon: "fa-solid fa-screwdriver-wrench" },
  { id: "lighting-work", title: "Lighting Works", subtitle: "Indoor, outdoor and decorative lighting", icon: "fa-solid fa-lightbulb" },
  { id: "home-general-maintenance", title: "Home General Maintenance", subtitle: "Routine maintenance and general repairs", icon: "fa-solid fa-house-circle-check" },
  { id: "wooden-work", title: "Wooden Work", subtitle: "Custom carpentry and joinery", icon: "fa-solid fa-hammer" },
  { id: "tile-wooden", title: "Tiles, Stone & Outdoor Works", subtitle: "Marble, granite, tiles, paving and outdoor structures", icon: "fa-solid fa-border-all" },
  { id: "renovation-remodeling", title: "Renovation & Remodeling", subtitle: "Washrooms, kitchens and full villa renovation", icon: "fa-solid fa-trowel" },
].map(service => ({
  ...service,
  image: serviceCategories.find(category => category.id === service.id)!.image,
}));

const reasons = [
  { title: "Professional technical team", desc: "Technicians across painting, AC, plumbing, electrical and more.", icon: "fa-solid fa-user-gear" },
  { title: "Residential and commercial experience", desc: "Apartments, villas, hotels, offices and retail premises.", icon: "fa-solid fa-building" },
  { title: "Wide range of technical services", desc: "Eleven categories so one company can handle many jobs.", icon: "fa-solid fa-screwdriver-wrench" },
  { title: "Customer-focused approach", desc: "We listen to your requirements and explain the work clearly.", icon: "fa-solid fa-comments" },
  { title: "Professional service coordination", desc: "A single point of contact for multi-trade requests.", icon: "fa-solid fa-clipboard-check" },
  { title: "UAE service coverage", desc: "Serving clients across all seven emirates.", icon: "fa-solid fa-location-dot" },
];

const projects = [
  { name: "Park Inn by Radisson", location: "Dubai Motor City" },
  { name: "M Gallery by Sofitel", location: "Palm Jumeirah, Dubai" },
  { name: "Ramada by Wyndham Downtown Dubai", location: "Downtown Dubai" },
];

const questions = [
  { q: "What services does Home Rescue offer?", a: "We offer painting, AC repair and maintenance, plumbing, electrical, ceiling and gypsum works, handyman, lighting, home maintenance, wooden work, tiles and outdoor works and renovation services." },
  { q: "Which areas do you cover?", a: "Home Rescue serves residential and commercial clients across all seven emirates: Dubai, Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Fujairah and Umm Al Quwain." },
  { q: "How do I book a service?", a: "Call +971 52 452 4295, message us on WhatsApp, or send the contact form with your service, location and a short description. Our team will respond to confirm the details." },
  { q: "Do you work on both residential and commercial properties?", a: "Yes. We work with homeowners, landlords, hotels, offices and other commercial clients." },
  { q: "Do you offer emergency service?", a: "You can contact the team by phone or WhatsApp at any time to report an urgent issue such as an AC failure or a leak. Please call to confirm availability for your location." },
  { q: "What payment methods do you accept?", a: "We accept cash, card payments and bank transfer. Payment details are confirmed with your quotation or invoice." },
  { q: "How do estimates and quotations work?", a: "Costs depend on the scope of work. Share the details with our team and we will confirm the quotation process for your request." },
];

const additionalQuestions = [
  { q: "Are you licensed and insured?", a: "Yes, Home Rescue is fully legally registered and licensed under the Dubai Department of Economy and Tourism (DET), and we hold comprehensive public liability insurance so your property is 100% covered." },
  { q: "Do you bring your own tools and materials?", a: "Yes, our maintenance specialists arrive in fully-equipped service vehicles stocked with professional tools and standard consumables. We can also procure high-quality materials and parts with full manufacturer warranties on your behalf." },
  { q: "Is there any warranty or guarantee on your work?", a: "Absolutely. All our services are backed by a robust 100% quality guarantee. If you encounter any issues with the completed work, contact our 24/7 helpline and we will resolve it promptly at zero additional cost." },
];

function HomeQuestion({item}: {item: {q: string; a: string}}) {
  const [isOpen, setOpen] = React.useState(false);
  const answerId = React.useId();
  return (
    <div className="border border-gray-100 rounded-[24px] overflow-hidden bg-[#fafafa]">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={answerId}
        onClick={() => setOpen(!isOpen)}
        className="w-full flex items-center justify-between p-6 text-left font-black text-brand-navy text-sm md:text-base tracking-tight hover:text-brand-gold transition-colors duration-200 cursor-pointer"
      >
        <span className="uppercase">{item.q}</span>
        <span aria-hidden="true" className="text-brand-gold text-lg md:text-xl font-black shrink-0 ml-4">
          {isOpen ? "−" : "+"}
        </span>
      </button>
      <div id={answerId} hidden={!isOpen}>
        <div className="p-6 text-xs md:text-sm text-gray-500 leading-relaxed font-bold bg-white">{item.a}</div>
      </div>
    </div>
  );
}

const Home = () => {
  const { openBooking } = useBooking();
  const [activeBanner, setActiveBanner] = React.useState(0);
  const banner = banners[activeBanner];

  return (
    <div className="resq-home flex flex-col bg-white">
      <Helmet>
        <title>Home Maintenance Services in Dubai & UAE | Resqhome</title>
        <meta name="description" content="Premium home maintenance across all 7 Emirates — AC, plumbing, electrical, painting, ceiling & handyman. Licensed, insured, 24/7. Book a free inspection." />
        <link rel="canonical" href="https://resqhome.ae/" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [...questions, ...additionalQuestions].map(({q, a}) => ({
              "@type": "Question",
              "name": q,
              "acceptedAnswer": { "@type": "Answer", "text": a }
            }))
          })}
        </script>
      </Helmet>
      <TopBar />
      <Navbar />

      {/* Hero Section */}
      <section id="banner" className="relative min-h-[500px] md:min-h-[600px] flex items-center overflow-hidden bg-[#08264B]">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/work_site_1.webp" 
            alt="Premium luxury Dubai villa interior with Burj Khalifa view" 
            className="w-full h-full object-cover opacity-95 object-center md:object-right transition-opacity duration-500"
            referrerPolicy="no-referrer"
          />
          {/* Gradient to ensure readability on the left while letting the high-end right skyline view pop */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#08264B]/95 via-[#08264B]/65 to-transparent"></div>
          {/* Bottom fade into the dark section of the page */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#08264B] via-transparent to-transparent opacity-70"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8 w-full flex flex-col lg:flex-row items-center gap-8 lg:gap-12 pt-8 md:pt-12 pb-24 md:pb-32 lg:pb-28">
          
          {/* Left Content */}
          <motion.div 
            initial={{opacity: 0, x: -30}}
            animate={{opacity: 1, x: 0}}
            transition={{duration: 0.8}}
            className="flex-1 space-y-6 md:space-y-10 text-center lg:text-left bg-[#08264B]/20 lg:bg-transparent p-4 md:p-6 lg:p-0 rounded-3xl backdrop-blur-[1px] lg:backdrop-blur-0"
          >
            <div className="space-y-3 md:space-y-4">
              <span className="text-brand-gold font-black tracking-[0.25em] uppercase text-[11px] md:text-[11px] block opacity-95 drop-shadow">Premium Technical Services</span>
              <h1 aria-live="polite" className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-serif font-black leading-[1.1] text-white tracking-tighter drop-shadow-xl">
                {banner.title} <span className="text-brand-gold">{banner.accent}</span>
              </h1>
            </div>

            <p className="text-sm md:text-lg text-gray-200 max-w-lg mx-auto lg:mx-0 leading-relaxed font-bold drop-shadow-sm">
              {banner.text}
            </p>
            <div className="bannerTools" role="group" aria-label="Homepage banners">
              {banners.map((item, index) => (
                <button
                  type="button"
                  key={item.title}
                  aria-label={`Banner ${index + 1}: ${item.title} ${item.accent}`}
                  aria-pressed={activeBanner === index}
                  onClick={() => setActiveBanner(index)}
                >
                  {String(index + 1).padStart(2, '0')}
                </button>
              ))}
              <a href="#services">Explore Our Services <span aria-hidden="true">↓</span></a>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap justify-center lg:justify-start gap-4 md:gap-5 pt-2">
              <button 
                onClick={() => openBooking()}
                data-gtm-label="Book Free Inspection - Hero"
                className="bg-brand-gold text-brand-navy hover:bg-[#c4941c] px-6 md:px-8 py-3 md:py-4 rounded-2xl font-black text-[11px] md:text-xs uppercase tracking-widest flex items-center justify-center gap-4 shadow-[0_20px_40px_-10px_rgba(217,165,32,0.4)] transition-all active:scale-95 cursor-pointer"
              >
                <i className="fa-solid fa-calendar-check text-lg md:text-xl"></i>
                BOOK FREE INSPECTION
              </button>
              <a 
                href="https://wa.me/971524524295?text=Hi%20Home%20Rescue!%20%F0%9F%91%8B%0A%0AI'm%20interested%20in%20your%20services.%20Please%20contact%20me%20to%20discuss%20my%20needs.%0A%0AThank%20you!"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppConversion('Chat on WhatsApp - Hero')}
                data-gtm-label="Chat on WhatsApp - Hero"
                className="bg-[#08264B]/40 backdrop-blur-md border border-white/10 text-white hover:bg-white hover:text-brand-navy px-6 md:px-8 py-3 md:py-4 rounded-2xl font-black text-[11px] md:text-xs uppercase tracking-widest flex items-center justify-center gap-4 transition-all active:scale-95 group cursor-pointer"
              >
                <MessageCircle className="w-5 h-5 text-brand-gold" /> CHAT ON WHATSAPP
              </a>
            </div>

            {/* Emergency & Reassurance Badges */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-1 text-white text-[11px] md:text-xs uppercase tracking-wider font-bold select-none">
              <div className="bg-[#C9153B] text-white px-4 py-2 rounded-full border border-red-500/20 flex items-center gap-2 animate-pulse shadow-md">
                <span className="w-2 h-2 rounded-full bg-white block"></span>
                <span>24/7 Emergency · Technician at your door in 1–2 hours</span>
              </div>
              <div className="text-brand-gold flex items-center gap-2 px-3 py-2 bg-white/5 rounded-full border border-white/5">
                <ShieldCheck className="w-4 h-4 text-brand-gold" />
                <span>Free inspection · No hidden charges</span>
              </div>
            </div>

            <div className="flex flex-wrap justify-center lg:justify-start gap-x-6 md:gap-x-10 gap-y-4 md:gap-y-6 pt-8 md:pt-10 border-t border-white/10">
              <div className="flex items-center gap-2 text-[11px] md:text-[11px] font-black uppercase text-white tracking-widest group">
                <Users className="w-3.5 h-3.5 md:w-4 md:h-4 text-brand-gold" />
                Professionals
              </div>
              <div className="flex items-center gap-2 text-[11px] md:text-[11px] font-black uppercase text-white tracking-widest group">
                <Clock className="w-3.5 h-3.5 md:w-4 md:h-4 text-brand-gold" />
                On-Time
              </div>
              <div className="flex items-center gap-2 text-[11px] md:text-[11px] font-black uppercase text-white tracking-widest group">
                <ShieldCheck className="w-3.5 h-3.5 md:w-4 md:h-4 text-brand-gold" />
                Guaranteed
              </div>
              <div className="flex items-center gap-2 text-[11px] md:text-[11px] font-black uppercase text-white tracking-widest group">
                <Award className="w-3.5 h-3.5 md:w-4 md:h-4 text-brand-gold" />
                Affordable
              </div>
            </div>
          </motion.div>

          {/* Right Service Grid */}
          <motion.div 
            initial={{opacity: 0, scale: 0.9}}
            animate={{opacity: 1, scale: 1}}
            transition={{duration: 0.8, delay: 0.2}}
            className="hidden lg:grid flex-1 grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6 w-full"
          >
            {homeServices.slice(0, 6).map(s => (
              <Link 
                key={s.id}
                to={`/services/${s.id}`}
                className="group relative aspect-square rounded-2xl md:rounded-[28px] overflow-hidden shadow-2xl border border-white/5 bg-brand-navy block transform hover:-translate-y-1 transition-all duration-300"
              >
                <img src={s.image} alt={s.title} className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-700 opacity-80" />
                <div className="absolute inset-0 bg-[#08264B]/40 group-hover:bg-transparent transition-colors" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08264B] via-[#08264B]/20 to-transparent opacity-90" />
                <div className="absolute bottom-0 left-0 right-0 p-3 md:p-5 flex items-center gap-2 md:gap-3">
                   <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg md:rounded-xl bg-brand-gold flex items-center justify-center text-brand-navy text-[12px] md:text-[14px] shadow-lg shrink-0">
                     <i className={s.icon}></i>
                   </div>
                   <span className="text-white text-[11px] md:text-[11px] font-black uppercase tracking-widest leading-tight">{s.title}</span>
                </div>
              </Link>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats Banner (Overlapping) */}
      <div id="figures" className="relative -mt-16 md:-mt-24 lg:-mt-20 left-0 right-0 z-30 px-4 md:px-8">
        <div className="max-w-7xl mx-auto bg-white rounded-[32px] md:rounded-[40px] p-5 md:p-8 lg:p-10 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.15)] border border-gray-100/50">
           <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 lg:divide-x divide-gray-100">
             {[
               {label: 'Projects Completed', val: '1,000+', icon: <Building2 />},
               {label: 'Happy Clients', val: '500+', icon: <Users />},
               {label: 'Years of Experience', val: '10+', icon: <Award />},
               {label: 'Coverage', val: 'UAE', icon: <MapPin />},
             ].map((st, i) => (
               <div key={i} className="flex flex-col sm:flex-row items-center gap-2 md:gap-6 group lg:px-4 xl:px-8 text-center sm:text-left">
                 <div className="w-10 h-10 sm:w-16 sm:h-16 lg:w-20 lg:h-20 rounded-xl md:rounded-[28px] bg-brand-gold/5 flex items-center justify-center text-brand-gold group-hover:bg-brand-gold group-hover:text-brand-navy transition-all duration-300 shrink-0 border border-brand-gold/5">
                    {React.cloneElement(st.icon as React.ReactElement, { className: "w-5 h-5 md:w-8 md:h-8 lg:w-10 lg:h-10" })}
                 </div>
                 <div className="space-y-0">
                   <div className="text-xl sm:text-3xl lg:text-4xl xl:text-5xl font-black text-brand-navy tracking-tighter leading-none">{st.val}</div>
                   <div className="text-[11px] md:text-[11px] text-gray-400 font-bold uppercase tracking-[0.2em] leading-none pt-1">{st.label}</div>
                 </div>
               </div>
             ))}
           </div>
        </div>
      </div>

      {/* How It Works Section */}
      <section id="process" className="py-12 md:py-12 px-6 md:px-8 bg-[#faf9f6]/30 border-b border-gray-50 relative">
        <div className="max-w-7xl mx-auto pt-10 md:pt-14 relative z-10">
          <div className="text-center space-y-2 md:space-y-3 mb-8 md:mb-10">
            <span className="text-brand-gold font-black tracking-[0.4em] uppercase text-[11px] md:text-[11px] block">How it works</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl text-brand-navy font-serif font-black uppercase tracking-tight">
              Our working <span className="text-brand-gold italic">process</span>
            </h2>
            <div className="w-16 h-1 bg-brand-gold mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Step 1 */}
            <div className="bg-white rounded-[32px] p-8 md:p-10 border border-gray-100 shadow-sm flex flex-col items-center text-center relative group hover:shadow-xl transition-all duration-300">
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-brand-gold text-brand-navy font-black flex items-center justify-center text-lg border-4 border-white shadow-md select-none">
                1
              </div>
              <div className="w-16 h-16 rounded-2xl bg-brand-gold/5 flex items-center justify-center text-brand-gold mb-6 group-hover:bg-brand-gold group-hover:text-brand-navy transition-all duration-300">
                <MessageCircle className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-black text-brand-navy mb-4 uppercase">Contact Our Team</h3>
              <p className="text-sm text-gray-500 leading-relaxed font-bold opacity-70 mb-6 flex-1">
                Call, WhatsApp or submit the contact form with a short description of the work.
              </p>
              <div className="flex gap-2 w-full mt-auto">
                <button 
                  onClick={() => openBooking()} 
                  data-gtm-label="Book Form - Step 1"
                  className="flex-1 bg-brand-gold text-brand-navy font-black text-[12px] uppercase tracking-widest py-3.5 rounded-xl hover:bg-[#c4941c] transition-all duration-300 cursor-pointer active:scale-95"
                >
                  Book Form
                </button>
                <a 
                  href="https://wa.me/971524524295?text=Hi%20Home%20Rescue!%20%F0%9F%91%8B%0A%0AI'm%20interested%20in%20your%20services.%20Please%20contact%20me%20to%20discuss%20my%20needs.%0A%0AThank%20you!"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppConversion('WhatsApp - Step 1')}
                  data-gtm-label="WhatsApp - Step 1"
                  className="flex-1 border-2 border-brand-gold text-brand-navy font-black text-[12px] uppercase tracking-widest py-3 px-2 rounded-xl hover:bg-brand-gold transition-all duration-300 flex items-center justify-center gap-1 cursor-pointer text-center"
                >
                  WhatsApp
                </a>
              </div>
            </div>

            {/* Step 2 */}
            <div className="bg-white rounded-[32px] p-8 md:p-10 border border-gray-100 shadow-sm flex flex-col items-center text-center relative group hover:shadow-xl transition-all duration-300">
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-brand-gold text-brand-navy font-black flex items-center justify-center text-lg border-4 border-white shadow-md select-none">
                2
              </div>
              <div className="w-16 h-16 rounded-2xl bg-brand-gold/5 flex items-center justify-center text-brand-gold mb-6 group-hover:bg-brand-gold group-hover:text-brand-navy transition-all duration-300">
                <Clock className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-black text-brand-navy mb-4 uppercase">Discuss Your Requirements</h3>
              <p className="text-sm text-gray-500 leading-relaxed font-bold opacity-70 mb-6 flex-1">
                We confirm the scope, location and the best way to proceed.
              </p>
              <button 
                onClick={() => openBooking()} 
                data-gtm-label="Track / Request Call - Step 2"
                className="w-full bg-brand-gold text-brand-navy font-black text-[12px] uppercase tracking-widest py-3.5 rounded-xl hover:bg-[#c4941c] transition-all duration-300 mt-auto cursor-pointer active:scale-95"
              >
                Track / Request Call
              </button>
            </div>

            {/* Step 3 */}
            <div className="bg-white rounded-[32px] p-8 md:p-10 border border-gray-100 shadow-sm flex flex-col items-center text-center relative group hover:shadow-xl transition-all duration-300">
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-brand-gold text-brand-navy font-black flex items-center justify-center text-lg border-4 border-white shadow-md select-none">
                3
              </div>
              <div className="w-16 h-16 rounded-2xl bg-brand-gold/5 flex items-center justify-center text-brand-gold mb-6 group-hover:bg-brand-gold group-hover:text-brand-navy transition-all duration-300">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-black text-brand-navy mb-4 uppercase">Receive Technical Service</h3>
              <p className="text-sm text-gray-500 leading-relaxed font-bold opacity-70 mb-6 flex-1">
                Our technicians carry out the agreed work to a professional standard.
              </p>
              <a 
                href="tel:+971524524295"
                onClick={() => trackPhoneConversion('Call Emergency 24/7 - Step 3')}
                data-gtm-label="Call Emergency 24/7"
                className="w-full bg-brand-gold text-brand-navy font-black text-[12px] uppercase tracking-widest py-3.5 rounded-xl hover:bg-[#c4941c] transition-all duration-300 mt-auto cursor-pointer active:scale-95 flex items-center justify-center text-center"
              >
                Call Emergency 24/7
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-12 md:py-12 px-3 sm:px-6 md:px-8 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10 pt-8 md:pt-0">
          <div className="text-center space-y-2 md:space-y-3 mb-8 md:mb-10">
            <motion.div 
              initial={{opacity: 0, scale: 0.9}}
              whileInView={{opacity: 1, scale: 1}}
              className="inline-flex items-center gap-3"
            >
              <div className="w-8 md:w-10 h-px bg-brand-gold"></div>
              <span className="text-brand-gold font-black tracking-[0.4em] uppercase text-[11px] md:text-[11px]">Our Services</span>
              <div className="w-8 md:w-10 h-px bg-brand-gold"></div>
            </motion.div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-brand-navy font-serif tracking-tight leading-tight">Complete technical solutions <span className="text-brand-gold italic">for every need</span></h2>
            <p className="serviceLine">Eleven service categories, each with dedicated sub-service pages describing what is included.</p>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4 md:gap-6">
            {homeServices.map((service, i) => (
              <motion.div 
                key={service.id}
                initial={{opacity: 0, y: 30}}
                whileInView={{opacity: 1, y: 0}}
                transition={{delay: i * 0.1}}
                whileHover={{y: -10}}
                className="group bg-white rounded-xl sm:rounded-2xl md:rounded-[32px] overflow-hidden shadow-sm hover:shadow-2xl border border-gray-100 flex flex-col h-full transition-all duration-500"
              >
                <Link to={`/services/${service.id}`} className="flex flex-col h-full w-full">
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <img src={service.image} alt={service.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                    <div className="absolute inset-0 bg-brand-navy/10 group-hover:bg-transparent transition-colors"></div>
                    <div className="absolute top-2 left-2 sm:top-3 sm:left-3 md:top-5 md:left-5">
                      <div className="w-6 h-6 sm:w-8 sm:h-8 md:w-12 md:h-12 bg-white/95 backdrop-blur-md rounded-lg md:rounded-2xl flex items-center justify-center text-brand-navy shadow-lg group-hover:bg-brand-gold group-hover:text-brand-navy transition-all duration-300">
                        <i className={cn(service.icon, "text-[10px] sm:text-sm md:text-xl")}></i>
                      </div>
                    </div>
                  </div>
                  <div className="p-2 sm:p-4 md:p-8 flex flex-col flex-1 gap-1 md:gap-3">
                    <h3 className="text-[11px] sm:text-sm md:text-lg font-black text-brand-navy leading-tight">{service.title}</h3>
                    <p className="hidden md:block text-sm text-gray-500 leading-relaxed font-medium flex-1">
                      {service.subtitle}
                    </p>
                    <div 
                      className="flex items-center gap-1 sm:gap-2 text-brand-gold font-black text-[11px] sm:text-[11px] md:text-[11px] uppercase tracking-widest group-hover:gap-2 md:group-hover:gap-4 transition-all pt-1 md:pt-4"
                    >
                      Details <ArrowRight className="w-2.5 h-2.5 sm:w-3 sm:h-3 md:w-4 md:h-4" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Link to="/services" className="bg-brand-navy text-white px-9 py-4 rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:bg-brand-gold hover:text-brand-navy transition-all shadow-xl shadow-brand-navy/10 flex items-center gap-4 mx-auto w-fit active:scale-95">
              VIEW ALL SERVICES <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <section id="about">
        <div className="inside">
          <div className="photo">
            <img
              src="/images/home/about-renovation.jpg"
              alt="Interior renovation work in progress"
              width={2400}
              height={1600}
              loading="lazy"
            />
            <div><strong>10+</strong>Years of Experience</div>
          </div>
          <div>
            <div className="cap">About Home Rescue</div>
            <h2>A technical services company serving the UAE</h2>
            <p>HOME RESCUE TECHNICAL SERVICES is a Dubai-based technical services and property maintenance company. Our teams handle painting, AC, plumbing, electrical, ceiling, joinery, lighting and general maintenance work.</p>
            <p>We work with homeowners, landlords, hotels and commercial clients, and our focus is professional workmanship, clear communication and a service that is easy to book.</p>
            <ul>
              <li>Apartments, villas and townhouses</li>
              <li>Hotels and hospitality properties</li>
              <li>Offices and retail premises</li>
              <li>Landlords and property managers</li>
            </ul>
            <Link to="/about" className="home-link">Learn More About Us <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      {/* Transparent Starting Prices Section */}
      <section className="py-12 md:py-12 px-6 md:px-8 bg-brand-cream/5 border-t border-b border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-2 md:space-y-3 mb-8 md:mb-10">
            <span className="text-brand-gold font-black tracking-[0.4em] uppercase text-[11px] md:text-[11px] block">CLEAR ESTIMATES</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl text-brand-navy font-serif font-black uppercase tracking-tight">
              Transparent Starting <span className="text-brand-gold italic">Prices</span>
            </h2>
            <p className="text-xs md:text-sm text-gray-500 font-bold uppercase tracking-widest">NO SURPRISES. NO HIDDEN EXTRA COSTS.</p>
            <div className="w-16 h-1 bg-brand-gold mx-auto"></div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-12">
            {[
              { title: 'AC Services', price: 'AED 99', desc: 'Starting from, includes basic checking & mini servicing' },
              { title: 'Plumbing Works', price: 'AED 150', desc: 'Starting from, includes leak diagnostics/fitting fix' },
              { title: 'Painting Works', price: 'AED 200', desc: 'Starting from, room-based or selective wall works' },
              { title: 'Electrical Works', price: 'AED 200', desc: 'Starting from, power diagnostics/fitting fixtures' },
            ].map((p, i) => (
              <div key={i} className="bg-white rounded-[32px] p-6 md:p-8 border border-gray-100 shadow-sm flex flex-col items-center text-center group hover:border-brand-gold transition-colors duration-300">
                <h3 className="text-sm md:text-base font-black text-brand-navy uppercase tracking-wide mb-2">{p.title}</h3>
                <div className="text-3xl md:text-4xl font-serif font-black text-brand-gold mb-3">{p.price}</div>
                <p className="text-[11px] md:text-xs text-gray-400 font-bold tracking-tight uppercase leading-relaxed mt-2 select-none">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="bg-brand-navy text-white rounded-[40px] p-8 md:p-12 text-center max-w-4xl mx-auto border border-white/5 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 opacity-10 pointer-events-none" style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "12px 12px" }}></div>
            <p className="text-sm md:text-lg font-black tracking-wide text-brand-gold uppercase mb-4">★ Quality Handyman Reassurance</p>
            <h3 className="text-xl md:text-2xl font-serif font-black uppercase mb-6 leading-relaxed">
              Final Price After Free Inspection — <span className="text-brand-gold">No Hidden Charges.</span>
            </h3>
            <button 
              onClick={() => openBooking()} 
              className="bg-brand-gold text-brand-navy font-black text-xs uppercase tracking-[0.2em] py-3.5 px-8 rounded-2xl hover:bg-[#c4941c] transition-all shadow-xl shadow-yellow-500/10 active:scale-95 cursor-pointer"
            >
              Get a Free Quote
            </button>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE & PROOF SECTION (New Unified Layout) */}
      <section id="why" className="py-12 md:py-12 px-6 md:px-8 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto space-y-6 md:space-y-10">
          
          {/* Why Choose Banner */}
          <div className="bg-[#08264B] rounded-[40px] md:rounded-[60px] p-5 md:p-8 lg:p-10 shadow-3xl relative overflow-hidden">
            <div className="text-center mb-4 md:mb-6">
              <h2 className="text-white text-xl sm:text-2xl md:text-4xl font-serif font-black uppercase tracking-widest leading-tight">
                Why Choose <br className="sm:hidden" /> <span className="text-brand-gold">Home Rescue</span>?
              </h2>
            </div>
            
            <div className="grid reasons gap-6 md:gap-8 items-start">
              {reasons.map(item => (
                <div key={item.title} className="flex flex-col items-center text-center gap-4 md:gap-6 group transition-all">
                  <div className="w-12 h-12 md:w-16 md:h-16 bg-brand-gold/10 border border-brand-gold/20 rounded-2xl md:rounded-3xl flex items-center justify-center text-brand-gold group-hover:bg-brand-gold group-hover:text-brand-navy transition-all duration-300">
                    <i aria-hidden="true" className={item.icon} />
                  </div>
                  <div className="space-y-1 md:space-y-2">
                    <h3 className="text-white font-black text-sm md:text-lg tracking-tight leading-tight flex flex-col items-center">
                      {item.title}
                    </h3>
                    <p className="text-[11px] md:text-[11px] text-gray-400 font-bold uppercase tracking-wider leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Double Column: Work & Projects */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            
            {/* Before / After Our Work */}
            <div className="bg-white rounded-[60px] p-5 md:p-8 border border-gray-100 shadow-sm flex flex-col items-center h-full">
              <h3 className="text-brand-navy text-2xl md:text-3xl font-serif font-black mb-6 md:mb-8 uppercase tracking-tighter text-center">
                Before / After Our Work
              </h3>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 w-full mb-6 md:mb-8 flex-1">
                {[
                  { title: 'Wall Painting', img: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?q=80&w=600&fit=crop' },
                  { title: 'AC Services', img: 'https://images.unsplash.com/photo-1581094271901-8022df4466f9?q=80&w=600&fit=crop' },
                  { title: 'Bath Repair', img: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=600&fit=crop' },
                  { title: 'Ceiling Fix', img: 'https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?q=80&w=600&fit=crop' }
                ].map((work, i) => (
                  <div key={i} className="space-y-4">
                    <div className="aspect-[4/5.5] rounded-[24px] md:rounded-[32px] overflow-hidden relative shadow-lg group">
                      <img 
                        src={work.img} 
                        alt={work.title} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                        onError={(e) => { (e.target as HTMLImageElement).src = `https://placehold.co/400x550/08264B/D9A520?text=${encodeURIComponent(work.title)}` }}
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                      <div className="absolute bottom-2 left-2 right-2 md:bottom-3 md:left-3 md:right-3 flex justify-between gap-1">
                        <span className="bg-white/90 backdrop-blur-sm text-brand-navy text-[11px] md:text-[11px] font-black uppercase px-2 py-0.5 md:py-1 rounded-lg">Before</span>
                        <span className="bg-brand-gold text-brand-navy text-[11px] md:text-[11px] font-black uppercase px-2 py-0.5 md:py-1 rounded-lg">After</span>
                      </div>
                    </div>
                    <p className="text-[11px] md:text-[11px] font-black text-brand-navy text-center uppercase tracking-[0.1em]">{work.title}</p>
                  </div>
                ))}
              </div>
              
              <Link to="/portfolio" className="bg-brand-navy text-white px-10 py-4 md:px-12 md:py-5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-brand-gold hover:text-brand-navy transition-all flex items-center gap-4 shadow-xl shadow-brand-navy/10 mt-auto">
                VIEW TRANSFORMATIONS <ArrowRight className="w-4 h-4 md:w-5 md:h-5 text-brand-gold" />
              </Link>
            </div>

            {/* Featured projects */}
            <div id="projects" className="bg-white rounded-[60px] p-5 md:p-8 border border-gray-100 shadow-sm flex flex-col items-center h-full">
              <h3 className="text-brand-navy text-2xl md:text-3xl font-serif font-black mb-6 md:mb-8 uppercase tracking-tighter text-center">
                Featured projects
              </h3>
              <div className="home-projects">
                <p>Hospitality projects referenced by Home Rescue. Full details are published once documentation is confirmed.</p>
                {projects.map(project => (
                  <article key={project.name}>
                    <i aria-hidden="true" className="fa-solid fa-hotel" />
                    <div>
                      <small>Hospitality technical services</small>
                      <h4>{project.name}</h4>
                      <p>{project.location}</p>
                    </div>
                  </article>
                ))}
              </div>

              <Link to="/portfolio" className="bg-brand-navy text-white px-10 py-4 md:px-12 md:py-5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-brand-gold hover:text-brand-navy transition-all flex items-center gap-4 shadow-xl shadow-brand-navy/10 mt-auto">
                VIEW ALL PROJECTS <ArrowRight className="w-4 h-4 md:w-5 md:h-5 text-brand-gold" />
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-12 md:py-12 bg-white px-6 md:px-8 overflow-hidden">
        <div className="home-feedback">
          <div className="cap">Client feedback</div>
          <h2>Client reviews</h2>
          <p>We only publish verified customer reviews. Read what clients say about Home Rescue on Google, or contact us to speak with the team directly.</p>
          <div className="home-actions">
            <a className="home-link" href="https://www.google.com/search?q=HOME+RESCUE+TECHNICAL+SERVICES+Dubai+reviews" target="_blank" rel="noopener noreferrer">
              <i className="fa-brands fa-google" aria-hidden="true" />Google Reviews
            </a>
            <Link className="home-link secondary" to="/contact">Contact us →</Link>
          </div>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section id="faq" className="py-12 md:py-12 px-6 md:px-8 bg-[#faf9f6]/35 border-t border-b border-gray-100">
        <div className="max-w-4xl mx-auto">
          <div className="text-center space-y-2 md:space-y-3 mb-8 md:mb-10">
            <span className="text-brand-gold font-black tracking-[0.4em] uppercase text-[11px] md:text-[11px] block">FAQ</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl text-brand-navy font-serif font-black uppercase tracking-tight">
              Frequently asked <span className="text-brand-gold italic">questions</span>
            </h2>
            <div className="w-16 h-1 bg-brand-gold mx-auto"></div>
          </div>

          <div className="space-y-4">
            {questions.map(item => <React.Fragment key={item.q}><HomeQuestion item={item} /></React.Fragment>)}
            <details id="more-questions">
              <summary>More about insurance, materials and warranties</summary>
              <div className="space-y-4">
                {additionalQuestions.map(item => <React.Fragment key={item.q}><HomeQuestion item={item} /></React.Fragment>)}
              </div>
            </details>
          </div>
        </div>
      </section>

      {/* Unified UAE & CTA Section */}
      <section id="coverage" className="px-6 md:px-8 pb-10 md:pb-14">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row rounded-3xl md:rounded-[50px] overflow-hidden shadow-2xl border border-gray-100/10">
          {/* Left: UAE Coverage */}
          <div className="lg:w-1/2 bg-[#08264B] p-5 md:p-8 lg:p-10 text-center flex flex-col justify-center gap-6 md:gap-8">
            <h2 className="text-white text-2xl md:text-3xl font-serif font-black uppercase tracking-widest leading-tight">
              Serving the seven emirates
            </h2>
            <div className="grid grid-cols-4 sm:grid-cols-7 lg:grid-cols-4 xl:grid-cols-7 gap-y-6 md:gap-y-10 gap-x-4 md:gap-x-6 justify-center">
              {[
                {name: 'Dubai', icon: 'fa-solid fa-hotel'},
                {name: 'Abu Dhabi', icon: 'fa-solid fa-mosque'},
                {name: 'Sharjah', icon: 'fa-solid fa-landmark'},
                {name: 'Ajman', icon: 'fa-solid fa-ship'},
                {name: 'Ras Al Khaimah', icon: 'fa-solid fa-mountain-sun'},
                {name: 'Fujairah', icon: 'fa-solid fa-umbrella-beach'},
                {name: 'Umm Al Quwain', icon: 'fa-solid fa-water'},
                {name: 'UAE · Coverage', icon: 'fa-solid fa-globe'}
              ].map((emirate) => (
                <div key={emirate.name} className="flex flex-col items-center gap-3 md:gap-4 transition-transform hover:scale-110">
                  <div className="w-10 h-10 md:w-14 md:h-14 bg-white/5 rounded-xl md:rounded-2xl flex items-center justify-center text-white/30 border border-white/5 shrink-0">
                     <i className={cn(emirate.icon, "text-lg md:text-2xl")}></i>
                  </div>
                  <span className="text-[11px] md:text-[11px] text-gray-400 font-black uppercase tracking-[0.2em]">{emirate.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div id="contact" className="lg:w-1/2 bg-brand-gold p-5 md:p-8 lg:p-10 text-center flex flex-col justify-center gap-6 md:gap-8">
            <div className="space-y-2 md:space-y-3">
              <h2 className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-black uppercase tracking-tighter leading-none">
                Need Professional Technical Assistance?
              </h2>
              <p className="text-white font-bold text-sm md:text-lg max-w-md mx-auto opacity-90">
                Get in touch with Home Rescue Technical Services for professional property maintenance and technical solutions.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 md:gap-5 pt-2 md:pt-4 justify-center">
               <a 
                 href="tel:+971524524295"
                 onClick={() => trackPhoneConversion('Call Now - Bottom CTA')}
                 data-gtm-label="Call Now - Bottom CTA"
                 className="bg-white text-brand-navy px-6 md:px-9 py-3 md:py-4 rounded-2xl font-black text-[11px] md:text-xs uppercase tracking-widest hover:bg-brand-navy hover:text-white transition-all shadow-xl flex items-center justify-center gap-3 active:scale-95 cursor-pointer text-center"
               >
                 <Phone className="w-5 h-5" /> CALL NOW
               </a>
               <a 
                 href="https://wa.me/971524524295?text=Hi%20Home%20Rescue!%20%F0%9F%91%8B%0A%0AI'm%20interested%20in%20your%20services.%20Please%20contact%20me%20to%20discuss%20my%20needs.%0A%0AThank%20you!"
                 target="_blank"
                 rel="noopener noreferrer"
                 onClick={() => trackWhatsAppConversion('WhatsApp Us - Bottom CTA')}
                 data-gtm-label="WhatsApp Us - Bottom CTA"
                 className="bg-brand-navy text-white px-6 md:px-9 py-3 md:py-4 rounded-2xl font-black text-[11px] md:text-xs uppercase tracking-widest hover:bg-white hover:text-brand-navy transition-all shadow-xl flex items-center justify-center gap-3 active:scale-95 cursor-pointer text-center"
               >
                 <MessageCircle className="w-5 h-5 text-brand-gold" /> WHATSAPP US
               </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
