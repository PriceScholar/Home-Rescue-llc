import React from 'react';
import {Helmet} from 'react-helmet-async';
import { useParams, Link, useSearchParams, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  ChevronLeft, 
  Clock, 
  ShieldCheck, 
  UserCheck, 
  Box, 
  MessageCircle, 
  Phone,
  CircleCheck,
  ChevronRight,
  PlusCircle,
  CircleHelp,
  Star,
  Quote
} from 'lucide-react';
import { TopBar, Navbar, Footer } from './components/Navigation';
import VerifiedProjects from './components/VerifiedProjects';
import { servicesData } from './data/servicesData';
import { cn } from './lib/utils';
import { useLanguage } from './context/LanguageContext';
import { useBooking } from './components/BookingModal';
import { trackWhatsAppConversion, trackPhoneConversion } from './utils/trackConversion';
import { AcCleaningLanding } from './components/AcCleaningLanding';
import { servicePages, serviceImage, ServiceSections, ServiceEnquiry, CustomerReviews, messageUrl, fallbackImage } from './servicePages/ServiceSections';
import { serviceCopy, copyForPath } from './servicePages/ServiceAdditions';
import { ServiceFooter } from './servicePages/ServiceFooter';
import AcBrandsSection from './components/AcBrandsSection';

const AC_BRAND_SERVICE_IDS = [
  'ac-maintenance', 'emergency-ac-repair', 'new-ac-installation',
  'ac-ducting', 'central-ac', 'ac-gas-refilling', 'ac-filter-replacement',
  'duct-type-ac-install', 'chilled-water-ac', 'ac-contracts'
];

const isAcOrPlumbing = (id: string, title?: string): boolean => {
  const lowerId = (id || '').toLowerCase();
  const lowerTitle = (title || '').toLowerCase();
  return (
    lowerId.includes('ac-') ||
    lowerId.includes('-ac') ||
    lowerId === 'ac' ||
    lowerId.includes('plumb') ||
    lowerId.includes('drain') ||
    lowerId.includes('leak') ||
    lowerId.includes('water-heater') ||
    lowerId.includes('sanitary') ||
    lowerId.includes('pipe') ||
    lowerTitle.includes('ac ') ||
    lowerTitle.includes(' ac') ||
    lowerTitle === 'ac' ||
    lowerTitle.includes('air cond') ||
    lowerTitle.includes('plumbing') ||
    lowerTitle.includes('leak') ||
    lowerTitle.includes('drain') ||
    lowerTitle.includes('pipe')
  );
};

const MinimalAdHeader = () => {
  return (
    <nav className="bg-white px-4 md:px-8 flex justify-between items-center shadow-md sticky top-0 z-[100] h-14 md:h-16 w-full">
      {/* Logo Container - non-clickable */}
      <div className="flex items-center gap-2 md:gap-3 shrink-0 select-none">
        <div className="w-8 h-8 md:w-10 md:h-10 bg-brand-navy rounded-lg flex items-center justify-center border-2 border-brand-gold">
          <span className="text-brand-gold font-bold text-lg md:text-xl font-sans">H</span>
        </div>
        <div>
          <span className="text-base sm:text-lg md:text-xl font-bold text-brand-navy tracking-tight leading-none uppercase">HOME RESCUE</span>
          <p className="text-[11px] sm:text-[11px] md:text-[11px] text-brand-gold tracking-[0.2em] font-bold mt-0.5 sm:mt-1 uppercase">TECHNICAL SERVICES</p>
        </div>
      </div>

      {/* Phone CTA only */}
      <div className="flex items-center">
        <a 
          href="tel:+971524524295" 
          onClick={trackPhoneConversion}
          className="bg-[#C9153B] text-white px-6 py-2.5 sm:py-3 rounded-full hover:bg-opacity-90 flex items-center gap-2 shadow-lg text-[11px] sm:text-xs font-bold transition-transform active:scale-95 uppercase tracking-wider"
        >
          <Phone className="w-4 h-4" /> CALL NOW
        </a>
      </div>
    </nav>
  );
};

const MinimalAdFooter = () => {
  return (
    <footer className="bg-brand-navy text-white/60 py-8 px-6 text-center text-xs border-t border-white/5 relative overflow-hidden w-full">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-10"></div>
      <div className="relative z-10 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="font-medium text-gray-400">
          © {new Date().getFullYear()} <span className="text-white font-bold">Home Rescue Technical Services</span>. All Rights Reserved.
        </p>
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-6 text-[11px] font-bold uppercase tracking-widest text-brand-gold">
          <a href="tel:+971524524295" onClick={trackPhoneConversion} className="hover:text-white transition-colors">
            +971 52 452 4295
          </a>
          <span className="hidden sm:inline text-white/20">•</span>
          <span>Licensed & Insured</span>
          <span className="hidden sm:inline text-white/20">•</span>
          <span>Serving All 7 Emirates</span>
        </div>
      </div>
    </footer>
  );
};

interface ServiceDetailProps {
  serviceIdOverride?: string;
}

const WOODEN_WORK_SUBS = [
  'kitchen-carpentry', 'bespoke-kitchen', 'wardrobes-cupboards',
  'walk-in-closets', 'dressing-rooms', 'custom-furniture',
  'bedroom-furniture', 'tv-entertainment-units', 'outdoor-furniture'
];

const noSubscription = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;

const ServiceDetail: React.FC<ServiceDetailProps> = ({ serviceIdOverride }) => {
  const { serviceId, subServiceId } = useParams<{ serviceId?: string; subServiceId?: string }>();
  const [searchParams] = useSearchParams();
  const location = useLocation();
  // Static HTML is generated without query parameters. Hydrate the public route
  // before selecting the existing campaign landing page on a direct ad visit.
  const hydrated = React.useSyncExternalStore(noSubscription, clientSnapshot, serverSnapshot);
  const isAdMode = hydrated && searchParams.get('ad') === '1';

  const cleanPath = location.pathname.replace(/\/$/, '');
  const isDirectWoodenWorkRoot = cleanPath === '/wooden-work';
  const effectiveId = serviceIdOverride 
    || subServiceId 
    || (isDirectWoodenWorkRoot ? 'wooden-work' : serviceId);

  const { openBooking } = useBooking();
  const page = effectiveId && Object.hasOwn(servicePages, effectiveId) ? servicePages[effectiveId] : null;
  // Ad campaigns keep their existing layout. Only reviewed public paths use the new content.
  const supportedPath = cleanPath === `/services/${effectiveId}` || isDirectWoodenWorkRoot ||
    (WOODEN_WORK_SUBS.includes(effectiveId || '') && cleanPath === `/wooden-work/${effectiveId}`);
  if (!effectiveId || !page || isAdMode || !supportedPath) {
    return <ExistingLanding serviceIdOverride={serviceIdOverride} />;
  }

  const copy = serviceCopy[effectiveId];
  const data = servicesData[effectiveId];
  const isWoodenWorkCategory = effectiveId === 'wooden-work';
  const isWoodenWorkSub = WOODEN_WORK_SUBS.includes(effectiveId);
  const canonicalUrl = 'https://resqhome.ae' + (
    effectiveId === 'ac-cleaning' ? '/services/ac-cleaning-dubai' : cleanPath
  );

  return (
    <div className="flex flex-col bg-white">
      <Helmet>
        <title>{page.seoTitle}</title>
        <meta name="description" content={page.description} />
        <link rel="canonical" href={canonicalUrl} />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "name": page.title,
            "description": page.description,
            "provider": {
              "@type": "LocalBusiness",
              "name": "Resqhome UAE",
              "image": "https://resqhome.ae/favicon-192.png",
              "telephone": "+971524524295",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Al Nahda",
                "addressLocality": "Dubai",
                "addressCountry": "AE"
              }
            },
            "areaServed": [
              { "@type": "AdministrativeArea", "name": "Dubai" },
              { "@type": "AdministrativeArea", "name": "Abu Dhabi" },
              { "@type": "AdministrativeArea", "name": "Sharjah" },
              { "@type": "AdministrativeArea", "name": "Ajman" },
              { "@type": "AdministrativeArea", "name": "Ras Al Khaimah" },
              { "@type": "AdministrativeArea", "name": "Fujairah" },
              { "@type": "AdministrativeArea", "name": "Umm Al Quwain" }
            ],
            "hasOfferCatalog": {
              "@type": "OfferCatalog",
              "name": `${data.title} Packages`,
              "itemListElement": page.packages.map(pkg => ({
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": pkg.name
                },
                ...(/^AED [0-9,]+$/.test(pkg.price) ? {
                  price: pkg.price.replace(/[^0-9]/g, ''), priceCurrency: 'AED'
                } : {})
              }))
            }
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": isWoodenWorkSub ? [
              {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": "https://resqhome.ae"
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": "Services",
                "item": "https://resqhome.ae/services"
              },
              {
                "@type": "ListItem",
                "position": 3,
                "name": "Wooden Work",
                "item": "https://resqhome.ae/wooden-work"
              },
              {
                "@type": "ListItem",
                "position": 4,
                "name": data.title,
                "item": canonicalUrl
              }
            ] : isWoodenWorkCategory ? [
              {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": "https://resqhome.ae"
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": "Services",
                "item": "https://resqhome.ae/services"
              },
              {
                "@type": "ListItem",
                "position": 3,
                "name": "Wooden Work",
                "item": "https://resqhome.ae/wooden-work"
              }
            ] : [
              {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": "https://resqhome.ae"
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": "Services",
                "item": "https://resqhome.ae/services"
              },
              {
                "@type": "ListItem",
                "position": 3,
                "name": data.title,
                "item": `https://resqhome.ae/services/${data.id}`
              }
            ]
          })}
        </script>
      </Helmet>
      <TopBar />
      <Navbar />
      {/* Breadcrumb - Minimalist Luxury Style */}
        <section className="bg-brand-cream/30 py-4 px-4 md:px-8 border-b border-gray-100">
          <div className="max-w-7xl mx-auto flex items-center gap-2 text-gray-400 text-[11px] font-bold uppercase tracking-widest flex-wrap">
            <Link to="/" className="hover:text-brand-gold transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3 opacity-30" />
            <Link to="/services" className="hover:text-brand-gold transition-colors">Services</Link>
            <ChevronRight className="w-3 h-3 opacity-30" />
            {isWoodenWorkSub ? (
              <>
                <Link to="/wooden-work" className="hover:text-brand-gold transition-colors">Wooden Work</Link>
                <ChevronRight className="w-3 h-3 opacity-30" />
                <span className="text-brand-navy">{data.title}</span>
              </>
            ) : isWoodenWorkCategory ? (
              <span className="text-brand-navy">Wooden Work</span>
            ) : (
              <span className="text-brand-navy">{data.title}</span>
            )}
          </div>
        </section>

      {/* Hero Section */}
      <section className="py-12 md:py-12 px-6 md:px-8 border-b border-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 md:gap-8 lg:gap-10 items-center">
            {/* Left Column: Image */}
            <motion.div 
              initial={false} 
              animate={{opacity: 1, x: 0}}
              className={cn(
                "relative rounded-3xl md:rounded-[2.5rem] overflow-hidden shadow-2xl bg-gray-100 aspect-[4/5] w-full max-w-[520px] mx-auto",
                (isWoodenWorkCategory || isWoodenWorkSub) && "bg-[#08264B]/5"
              )}
            >
              <img 
                key={effectiveId} src={serviceImage(effectiveId, page.image)} 
                alt={`${data.title} - Resqhome Dubai Technical Services`}
                width={1122}
                height={1402}
                className="w-full h-full object-cover"
                onError={e => fallbackImage(e, page.fallback)}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </motion.div>

            {/* Right Column: Content */}
            <div className="space-y-8 md:space-y-10">
              <div className="space-y-4 md:space-y-6">
                <motion.div 
                  initial={false}
                  animate={{opacity: 1, y: 0}}
                  className="flex items-center gap-3"
                >
                  <div className="w-8 h-[1px] bg-brand-red"></div>
                  <span className="text-brand-red font-bold text-[11px] md:text-[11px] uppercase tracking-[0.3em] rounded">
                    {copy?.parent ? copyForPath(copy.parent).label : page.directory ? 'Home Rescue · Dubai' : 'Bespoke Technical Solution'}
                  </span>
                </motion.div>
                <motion.h1 
                  initial={false}
                  animate={{opacity: 1, y: 0}}
                  transition={{delay: 0.1}}
                  className="text-4xl sm:text-5xl md:text-7xl font-serif text-brand-navy leading-tight font-bold"
                >
                  {copy?.title ?? page.title}
                </motion.h1>
                <motion.p 
                  initial={false}
                  animate={{opacity: 1, y: 0}}
                  transition={{delay: 0.2}}
                  className="text-gray-500 leading-relaxed text-lg md:text-xl font-light"
                >
                  {copy?.intro ?? page.intro}
                </motion.p>
              </div>

              {/* Technical Specs - Clean Luxury Table */}
              <motion.div 
                initial={false}
                animate={{opacity: 1, y: 0}}
                transition={{delay: 0.3}}
                className="grid grid-cols-1 gap-4 md:gap-6 pt-6 border-t border-gray-100"
              >
                {[
                  {label: page.specs[0], value: page.specs[1], icon: <Box className="w-4 h-4" />},
                  {label: page.specs[2], value: page.specs[3], icon: <UserCheck className="w-4 h-4" />},
                  {label: 'Warranty', value: 'As quoted', icon: <ShieldCheck className="w-4 h-4" />},
                ].map((row, i) => (
                  <div key={i} className="flex items-center justify-between group">
                    <div className="flex items-center gap-3 md:gap-4">
                      <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-brand-cream/50 flex items-center justify-center text-brand-gold group-hover:bg-brand-navy group-hover:text-white transition-all">
                        {row.icon}
                      </div>
                      <span className="text-[11px] md:text-[11px] font-bold text-gray-400 tracking-[0.2em] uppercase">{row.label}</span>
                    </div>
                    <span className="text-xs md:text-sm font-bold text-brand-navy uppercase tracking-wider">{row.value}</span>
                  </div>
                ))}
              </motion.div>

              {/* CTAs */}
              <motion.div 
                initial={false}
                animate={{opacity: 1, y: 0}}
                transition={{delay: 0.4}}
                className="flex flex-col sm:flex-row gap-4 pt-8"
              >
                <button 
                  onClick={() => openBooking(data.title, isAcOrPlumbing(data.id, data.title))}
                  data-gtm-label={'Request Inspection'}
                  className="flex-1 bg-brand-navy text-white px-10 py-5 rounded-full font-bold shadow-2xl hover:bg-brand-red transition-all flex items-center justify-center gap-3 uppercase text-xs tracking-widest cursor-pointer"
                >
                   {'Request Inspection'}
                </button>
                <a 
                  href={messageUrl(page.whatsapp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppConversion(`WhatsApp Expert - ${data.title}`)}
                  data-gtm-label={`WhatsApp Expert - ${data.title}`}
                  className="flex-1 bg-brand-green text-white px-10 py-5 rounded-full font-bold shadow-2xl hover:shadow-brand-green/20 transition-all flex items-center justify-center gap-3 uppercase text-xs tracking-widest cursor-pointer"
                >
                  <i className="fa-brands fa-whatsapp text-2xl"></i> WhatsApp Expert
                </a>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <ServiceSections page={page} copy={copy} current={effectiveId} />
      <VerifiedProjects servicePage />
      {/* Final CTA */}
      <section className="py-12 md:py-12 px-6 md:px-8">
        <div className="max-w-6xl mx-auto bg-brand-navy rounded-3xl md:rounded-[4rem] p-6 md:p-12 text-center text-white relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-brand-gold/5 blur-3xl rounded-full scale-150"></div>
          <div className="relative z-10 max-w-3xl mx-auto space-y-8 md:space-y-10">
            <h2 className="text-3xl md:text-7xl font-serif font-bold leading-tight">{copy ? 'Discuss this service with our team' : 'Elite Support for Premier Properties'}</h2>
            <p className="text-lg md:text-xl text-white/60">{copy ? 'Share your requirements by phone, WhatsApp or the contact form.' : 'Contact Home Rescue to confirm availability in your Dubai community.'}</p>
            <div className="flex flex-wrap justify-center gap-4 md:gap-6 pt-4 md:pt-6">
              <a 
                href="tel:+971524524295"
                onClick={() => trackPhoneConversion('Call Direct - Service Detail')}
                data-gtm-label="Call Direct - Service Detail"
                className="w-full sm:w-auto bg-brand-red text-white px-7 md:px-9 py-3 md:py-4 rounded-full font-bold text-sm md:text-lg hover:bg-white hover:text-brand-navy transition-all shadow-2xl flex items-center justify-center gap-4 uppercase tracking-widest cursor-pointer"
              >
                <Phone className="w-5 h-5 md:w-6 md:h-6" /> Call Direct
              </a>
            </div>
            <ServiceEnquiry page={page} current={effectiveId} />
          </div>
        </div>
      </section>

      <CustomerReviews />
      {copy ? <ServiceFooter /> : <Footer />}
    </div>
  );
};

const ExistingLanding: React.FC<ServiceDetailProps> = ({ serviceIdOverride }) => {
  const { serviceId, subServiceId } = useParams<{ serviceId?: string; subServiceId?: string }>();
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const isAdMode = searchParams.get('ad') === '1';

  const cleanPath = location.pathname.replace(/\/$/, '');
  const isDirectWoodenWorkRoot = cleanPath === '/wooden-work';
  const effectiveId = serviceIdOverride 
    || subServiceId 
    || (isDirectWoodenWorkRoot ? 'wooden-work' : serviceId);

  const { isRTL } = useLanguage();
  const { openBooking, askExpert, callNow } = useBooking();
  if (effectiveId === 'ac-cleaning-dubai' || effectiveId === 'ac-cleaning') {
    return <AcCleaningLanding isAdMode={isAdMode} />;
  }

  const rawData = effectiveId ? servicesData[effectiveId] : null;

  const isWoodenWorkCategory = effectiveId === 'wooden-work';
  const isWoodenWorkSub = WOODEN_WORK_SUBS.includes(effectiveId || '');
  const isWoodenWorkSection = isWoodenWorkCategory || isWoodenWorkSub || location.pathname.startsWith('/wooden-work');

  // Graceful fallback for all service data fields to prevent errors on incomplete/sub-service items
  const data = rawData ? {
    id: rawData.id || effectiveId || "service",
    title: rawData.title || "Premium Service",
    tagline: rawData.tagline || "TECHNICAL SERVICE DETAIL",
    description: rawData.description || "Premium home services in Dubai & UAE. Licensed Dubai technicians, fast response, transparent pricing. Book today.",
    image: rawData.image || "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&q=80&w=1200",
    estimateDuration: rawData.estimateDuration || "Flexible Duration",
    material: rawData.material || "Premium Approved Materials",
    technician: rawData.technician || "Certified Dubai Technicians",
    warranty: effectiveId === 'wall-painting' ? 'Warranty as quoted' : rawData.warranty || "Satisfaction Warranty Included",
    subServices: rawData.subServices || [],
    process: rawData.process || [],
    packages: effectiveId === 'wall-painting' ? servicePages['wall-painting'].packages.map(p => ({ ...p, recommended: p.featured })) : rawData.packages || [],
    faqs: rawData.faqs || [],
    reviews: rawData.reviews || []
  } : null;

  if (!data) {
    return (
      <div className="flex flex-col bg-white">
        {isAdMode ? <MinimalAdHeader /> : (
          <>
            <TopBar />
            <Navbar />
          </>
        )}
        <div className="flex-1 flex flex-col items-center justify-center p-6 md:p-10 text-center">
          <h1 className="text-5xl font-serif text-brand-navy mb-6">Service Excellence</h1>
          <p className="text-gray-500 mb-10 max-w-md leading-relaxed">We are currently refining the details for this technical specialty to ensure a premium experience. Please contact us directly for an immediate expert consultation.</p>
          {!isAdMode && (
            <Link to="/" className="bg-brand-navy text-white px-10 py-4 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-brand-gold transition-all">
              Return Home
            </Link>
          )}
        </div>
        {isAdMode ? <MinimalAdFooter /> : <Footer />}
      </div>
    );
  }

  // Robust resolver for finding a sub-service key by its name
  const getSubServiceId = (subName: string): string | null => {
    const cleanSubName = subName.trim().toLowerCase();
    
    const customMapping: Record<string, string> = {
      'interior/exterior': 'interior-painting',
      'wallpaper fix': 'villa-painting',
      'sanitary fix': 'sanitary-services',
      'leak detection': 'leakage-repair',
      'drain cleaning': 'drainage-cleaning',
      'fault repair': 'circuit-breakers',
      'contracting': 'electrical-contracting',
      'lighting': 'interior-exterior-light',
      'smart home': 'smart-home-solutions',
      'emergency': 'emergency-ac-repair',
      'new installation': 'new-ac-installation',
      'ac ducting': 'ac-ducting',
      'ac gas repair': 'ac-gas-refilling',
      'duct type install': 'duct-type-ac-install',
      'ceiling repair': 'ceiling-repair',
      'false ceiling': 'false-ceiling',
      'pop design': 'pop-design',
      'cove design': 'cove-ceiling',
      'marble work': 'marble-installation',
      'granite work': 'granite-work',
      'porcelain tiles': 'porcelain-tiles',
      'interlock stone': 'interlock-stones',
      'pergola': 'pergola-design',
      'gazebo': 'gazebo-construction',
      'outdoor kitchen': 'outdoor-kitchen',
      'wooden doors': 'wooden-doors',
      'tv installation': 'tv-installation',
      'drilling hanging': 'drilling-hanging',
      'curtain blinds': 'curtains-blinds',
      'door lock repair': 'door-lock-repair',
      'specialty lighting': 'led-light-installation',
      'outdoor lighting': 'outdoor-lighting',
      'decorative light': 'decorative-lighting',
      'smart lights': 'smart-lighting',
      'preventive': 'preventive-maintenance',
      'wall repair': 'wall-repair',
      'minor repair': 'minor-plumbing',
      'light repair': 'light-repair',
      'kitchen carpentry': 'kitchen-carpentry',
      'bespoke kitchen': 'bespoke-kitchen',
      'wardrobes & cupboards': 'wardrobes-cupboards',
      'wardrobes and cupboards': 'wardrobes-cupboards',
      'walk-in closets': 'walk-in-closets',
      'dressing rooms': 'dressing-rooms',
      'custom furniture': 'custom-furniture',
      'bedroom furniture': 'bedroom-furniture',
      'tv units & entertainment units': 'tv-entertainment-units',
      'tv units and entertainment units': 'tv-entertainment-units',
      'outdoor furniture': 'outdoor-furniture',
    };

    if (customMapping[cleanSubName]) {
      return customMapping[cleanSubName];
    }

    const matchedKey = Object.keys(servicesData).find(key => {
      const s = servicesData[key];
      return s.title.toLowerCase().trim() === cleanSubName;
    });
    
    if (matchedKey) return matchedKey;

    const slugified = cleanSubName
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-');
    
    if (servicesData[slugified]) {
      return slugified;
    }

    const looseMatchedKey = Object.keys(servicesData).find(key => {
      const s = servicesData[key];
      const sTitle = s.title.toLowerCase();
      return sTitle.includes(cleanSubName) || cleanSubName.includes(sTitle);
    });

    return looseMatchedKey || null;
  };

  const canonicalUrl = location.pathname.startsWith('/wooden-work')
    ? `https://resqhome.ae${cleanPath}`
    : `https://resqhome.ae/services/${data.id}`;

  return (
    <div className="flex flex-col bg-white">
      <Helmet>
        <title>{data.title.includes('in Dubai') ? `${data.title} & UAE | Resqhome` : `${data.title} in Dubai & UAE | Resqhome`}</title>
        <meta name="description" content={`${data.description} Licensed Dubai technicians, fast response, transparent pricing. Book today.`} />
        <link rel="canonical" href={canonicalUrl} />
        {isAdMode && <meta name="robots" content="noindex" />}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "name": data.title,
            "description": data.description,
            "provider": {
              "@type": "LocalBusiness",
              "name": "Resqhome UAE",
              "image": "https://resqhome.ae/favicon-192.png",
              "telephone": "+971524524295",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Al Nahda",
                "addressLocality": "Dubai",
                "addressCountry": "AE"
              }
            },
            "areaServed": [
              { "@type": "AdministrativeArea", "name": "Dubai" },
              { "@type": "AdministrativeArea", "name": "Abu Dhabi" },
              { "@type": "AdministrativeArea", "name": "Sharjah" },
              { "@type": "AdministrativeArea", "name": "Ajman" },
              { "@type": "AdministrativeArea", "name": "Ras Al Khaimah" },
              { "@type": "AdministrativeArea", "name": "Fujairah" },
              { "@type": "AdministrativeArea", "name": "Umm Al Quwain" }
            ],
            "hasOfferCatalog": {
              "@type": "OfferCatalog",
              "name": `${data.title} Packages`,
              "itemListElement": data.packages.map((pkg, idx) => ({
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": pkg.name
                },
                "price": pkg.price.replace(/[^\d]/g, ""),
                "priceCurrency": "AED"
              }))
            }
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": isWoodenWorkSub ? [
              {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": "https://resqhome.ae"
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": "Services",
                "item": "https://resqhome.ae/services"
              },
              {
                "@type": "ListItem",
                "position": 3,
                "name": "Wooden Work",
                "item": "https://resqhome.ae/wooden-work"
              },
              {
                "@type": "ListItem",
                "position": 4,
                "name": data.title,
                "item": canonicalUrl
              }
            ] : isWoodenWorkCategory ? [
              {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": "https://resqhome.ae"
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": "Services",
                "item": "https://resqhome.ae/services"
              },
              {
                "@type": "ListItem",
                "position": 3,
                "name": "Wooden Work",
                "item": "https://resqhome.ae/wooden-work"
              }
            ] : [
              {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": "https://resqhome.ae"
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": "Services",
                "item": "https://resqhome.ae/services"
              },
              {
                "@type": "ListItem",
                "position": 3,
                "name": data.title,
                "item": `https://resqhome.ae/services/${data.id}`
              }
            ]
          })}
        </script>
      </Helmet>
      {isAdMode ? <MinimalAdHeader /> : (
        <>
          <TopBar />
          <Navbar />
        </>
      )}

      {/* Breadcrumb - Minimalist Luxury Style */}
      {!isAdMode && (
        <section className="bg-brand-cream/30 py-4 px-4 md:px-8 border-b border-gray-100">
          <div className="max-w-7xl mx-auto flex items-center gap-2 text-gray-400 text-[11px] font-bold uppercase tracking-widest flex-wrap">
            <Link to="/" className="hover:text-brand-gold transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3 opacity-30" />
            <Link to="/services" className="hover:text-brand-gold transition-colors">Services</Link>
            <ChevronRight className="w-3 h-3 opacity-30" />
            {isWoodenWorkSub ? (
              <>
                <Link to="/wooden-work" className="hover:text-brand-gold transition-colors">Wooden Work</Link>
                <ChevronRight className="w-3 h-3 opacity-30" />
                <span className="text-brand-navy">{data.title}</span>
              </>
            ) : isWoodenWorkCategory ? (
              <span className="text-brand-navy">Wooden Work</span>
            ) : (
              <span className="text-brand-navy">{data.title}</span>
            )}
          </div>
        </section>
      )}

      {/* Hero Section */}
      <section className="py-12 md:py-12 px-6 md:px-8 border-b border-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 md:gap-8 lg:gap-10 items-center">
            {/* Left Column: Image */}
            <motion.div 
              initial={{opacity: 0, x: -30}} 
              animate={{opacity: 1, x: 0}}
              className={cn(
                "relative rounded-3xl md:rounded-[2.5rem] overflow-hidden shadow-2xl bg-gray-100 aspect-[4/5] w-full max-w-[520px] mx-auto",
                isWoodenWorkSection && "bg-[#08264B]/5"
              )}
            >
              <img 
                src={isWoodenWorkSection && data.image ? data.image : `/images/services/subs/${data.id}.jpg`} 
                alt={`${data.title} - Resqhome Dubai Technical Services`}
                width={1122}
                height={1402}
                className={cn(
                  "w-full h-full",
                  isWoodenWorkSection ? "object-contain object-top" : "object-cover"
                )}
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  if (target.src.includes('/images/services/subs/')) {
                    target.src = data.image || "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&q=80&w=1200";
                  } else {
                    target.onerror = null; 
                    target.src = 'https://placehold.co/800x600/1a3a6b/ffffff?text=Premium+Service';
                  }
                }}
              />
              {!isWoodenWorkSection && (
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              )}
            </motion.div>

            {/* Right Column: Content */}
            <div className="space-y-8 md:space-y-10">
              <div className="space-y-4 md:space-y-6">
                <motion.div 
                  initial={{opacity: 0, y: 10}}
                  animate={{opacity: 1, y: 0}}
                  className="flex items-center gap-3"
                >
                  <div className="w-8 h-[1px] bg-brand-red"></div>
                  <span className="text-brand-red font-bold text-[11px] md:text-[11px] uppercase tracking-[0.3em] rounded">
                    Bespoke Technical Solution
                  </span>
                </motion.div>
                <motion.h1 
                  initial={{opacity: 0, y: 20}}
                  animate={{opacity: 1, y: 0}}
                  transition={{delay: 0.1}}
                  className="text-4xl sm:text-5xl md:text-7xl font-serif text-brand-navy leading-tight font-bold"
                >
                  {data.title}
                </motion.h1>
                <motion.p 
                  initial={{opacity: 0, y: 20}}
                  animate={{opacity: 1, y: 0}}
                  transition={{delay: 0.2}}
                  className="text-gray-500 leading-relaxed text-lg md:text-xl font-light"
                >
                  {data.description}
                </motion.p>
              </div>

              {/* Technical Specs - Clean Luxury Table */}
              <motion.div 
                initial={{opacity: 0, y: 20}}
                animate={{opacity: 1, y: 0}}
                transition={{delay: 0.3}}
                className="grid grid-cols-1 gap-4 md:gap-6 pt-6 border-t border-gray-100"
              >
                {[
                  {label: 'Materials', value: data.material, icon: <Box className="w-4 h-4" />},
                  {label: 'Expertise', value: data.technician, icon: <UserCheck className="w-4 h-4" />},
                  {label: 'Warranty', value: data.warranty, icon: <ShieldCheck className="w-4 h-4" />},
                ].map((row, i) => (
                  <div key={i} className="flex items-center justify-between group">
                    <div className="flex items-center gap-3 md:gap-4">
                      <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-brand-cream/50 flex items-center justify-center text-brand-gold group-hover:bg-brand-navy group-hover:text-white transition-all">
                        {row.icon}
                      </div>
                      <span className="text-[11px] md:text-[11px] font-bold text-gray-400 tracking-[0.2em] uppercase">{row.label}</span>
                    </div>
                    <span className="text-xs md:text-sm font-bold text-brand-navy uppercase tracking-wider">{row.value}</span>
                  </div>
                ))}
              </motion.div>

              {/* CTAs */}
              <motion.div 
                initial={{opacity: 0, y: 20}}
                animate={{opacity: 1, y: 0}}
                transition={{delay: 0.4}}
                className="flex flex-col sm:flex-row gap-4 pt-8"
              >
                <button 
                  onClick={() => openBooking(data.title, isAcOrPlumbing(data.id, data.title))}
                  data-gtm-label={isAcOrPlumbing(data.id, data.title) ? "Book Now" : "Book Free Inspection"}
                  className="flex-1 bg-brand-navy text-white px-10 py-5 rounded-full font-bold shadow-2xl hover:bg-brand-red transition-all flex items-center justify-center gap-3 uppercase text-xs tracking-widest cursor-pointer"
                >
                   {isAcOrPlumbing(data.id, data.title) ? "Book Now" : "Book Free Inspection"}
                </button>
                <a 
                  href={`https://wa.me/971524524295?text=${encodeURIComponent(`Hi Home Rescue! 👋\n\nI have a question about *${data.title}* service.\n\nPlease contact me with more details.\n\nThank you!`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppConversion(`WhatsApp Expert - ${data.title}`)}
                  data-gtm-label={`WhatsApp Expert - ${data.title}`}
                  className="flex-1 bg-brand-green text-white px-10 py-5 rounded-full font-bold shadow-2xl hover:shadow-brand-green/20 transition-all flex items-center justify-center gap-3 uppercase text-xs tracking-widest cursor-pointer"
                >
                  <i className="fa-brands fa-whatsapp text-2xl"></i> WhatsApp Expert
                </a>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Services Grid */}
      {!isAdMode && (
        <section className="py-10 md:py-14 px-6 md:px-8 bg-brand-cream/10">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-6 md:mb-10 space-y-3 md:space-y-4">
              <span className="text-brand-gold font-bold tracking-[0.4em] uppercase text-[11px] md:text-[11px]">What is Included</span>
              <h2 className="text-3xl md:text-5xl font-serif text-brand-navy font-bold">Scope of Excellence</h2>
              <div className="w-24 h-[1px] bg-brand-gold mx-auto"></div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8">
              {data.subServices.map((sub, i) => {
                const subId = getSubServiceId(sub.name);
                const cardContent = (
                  <motion.div 
                    initial={{opacity: 0, y: 20}}
                    whileInView={{opacity: 1, y: 0}}
                    viewport={{once: true}}
                    transition={{delay: i * 0.1}}
                    className="bg-white p-5 md:p-8 rounded-3xl md:rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.03)] border border-gray-100 hover:-translate-y-2 transition-all duration-500 h-full group"
                  >
                    <div className="w-12 h-12 md:w-16 md:h-16 bg-brand-cream flex items-center justify-center rounded-xl md:rounded-2xl text-brand-navy group-hover:bg-brand-navy group-hover:text-white transition-all mb-6 md:mb-8 shadow-[0_10px_30px_rgba(0,0,0,0.05)]">
                      <i className={cn(sub.icon, "text-xl md:text-2xl text-brand-gold group-hover:text-white transition-colors")}></i>
                    </div>
                    <h4 className="text-lg md:text-2xl font-serif font-bold text-brand-navy mb-3 md:mb-4">{sub.name}</h4>
                    <p className="text-xs md:text-sm text-gray-500 leading-relaxed">{sub.desc}</p>
                  </motion.div>
                );

                if (subId) {
                  const targetUrl = (isWoodenWorkSection || isWoodenWorkCategory) 
                    ? `/wooden-work/${subId}` 
                    : `/services/${subId}`;
                  return (
                    <Link key={i} to={targetUrl} className="block h-full">
                      {cardContent}
                    </Link>
                  );
                }

                return (
                  <div key={i} className="h-full">
                    {cardContent}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {AC_BRAND_SERVICE_IDS.includes(data.id) && <AcBrandsSection />}

      {/* Process Steps */}
      <section className="py-10 md:py-14 px-6 md:px-8 bg-brand-navy text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-20"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-6 md:mb-10 space-y-3 md:space-y-4">
            <span className="text-brand-gold font-bold tracking-[0.4em] uppercase text-[11px] md:text-[11px] opacity-60">The Workflow</span>
            <h2 className="text-3xl md:text-6xl font-serif font-bold">Our Technical Process</h2>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {data.process.map((p, i) => (
              <motion.div 
                key={i} 
                initial={{opacity: 0, y: 20}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true}}
                transition={{delay: i * 0.1}}
                className="relative space-y-4 md:space-y-6 pt-6 md:pt-10"
              >
                <div className="text-6xl md:text-8xl font-serif font-bold text-white/5 absolute -top-4 md:-top-8 -left-2 z-0">{p.step}</div>
                <div className="relative z-10 space-y-4 md:space-y-6">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-brand-gold rounded-full flex items-center justify-center text-brand-navy font-bold shadow-xl">
                    <CircleCheck className="w-5 h-5 md:w-6 md:h-6" />
                  </div>
                  <h4 className="text-lg md:text-2xl font-serif font-bold leading-tight">{p.title}</h4>
                  <p className="text-white/50 text-[11px] md:text-sm leading-relaxed">{p.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Packages */}
      <section className="py-10 md:py-14 px-4 md:px-8 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto text-center mb-8 md:mb-10 space-y-4">
          <span className="text-brand-red font-black tracking-[0.3em] uppercase text-xs">Clear Investment</span>
          <h2 className="text-4xl md:text-5xl font-serif text-brand-navy font-bold">Standardized Pricing</h2>
        </div>
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-8 px-4">
          {data.packages.map((pkg, i) => (
            <motion.div 
              key={i}
              initial={{opacity: 0, y: 30}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true}}
              transition={{delay: i * 0.1}}
              className={cn(
                "rounded-[3rem] p-6 md:p-8 relative flex flex-col items-center transition-all duration-700",
                pkg.recommended 
                  ? "bg-brand-navy text-white shadow-2xl scale-105 z-10 overflow-hidden" 
                  : "bg-white text-brand-navy shadow-xl border border-gray-100"
              )}
            >
              {pkg.recommended && (
                <div className="absolute top-0 right-0 bg-brand-gold text-brand-navy px-8 py-3 rounded-bl-[2rem] font-bold text-[11px] uppercase tracking-widest">
                  Premier Choice
                </div>
              )}
              <h3 className="text-2xl font-serif font-bold mb-6 text-brand-gold uppercase tracking-widest">{pkg.name}</h3>
              <div className="flex items-end gap-2 mb-10">
                <span className="text-5xl font-serif font-black">{pkg.price}</span>
              </div>
              <div className="space-y-5 mb-12 flex-1 w-full border-t border-brand-gold/10 pt-10">
                {pkg.features.map((f, j) => (
                  <div key={j} className="flex items-center justify-center gap-3 text-sm font-medium opacity-80">
                    <CircleCheck className="w-4 h-4 text-brand-gold shrink-0" /> {f}
                  </div>
                ))}
              </div>
              <button 
                onClick={() => openBooking(`${data.title} - ${pkg.name}`)}
                className={cn(
                  "px-10 py-5 rounded-full font-bold text-[11px] uppercase tracking-[0.3em] transition-all w-full shadow-xl",
                  pkg.recommended ? "bg-white text-brand-navy hover:bg-brand-gold" : "bg-brand-navy text-white hover:bg-brand-red"
                )}
              >
                Request Proposal
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FAQs */}
      <section className="py-10 md:py-14 px-6 md:px-8 bg-brand-cream/20">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-6 md:mb-10 space-y-4">
            <CircleHelp className="w-12 h-12 md:w-16 md:h-16 text-brand-gold mx-auto opacity-30" />
            <h2 className="text-3xl md:text-5xl font-serif text-brand-navy font-bold">Frequently Asked</h2>
          </div>
          <div className="space-y-4 md:space-y-6">
            {data.faqs.map((faq, i) => (
              <details key={i} className="group bg-white rounded-2xl md:rounded-[2rem] p-6 md:p-8 cursor-pointer shadow-[0_10px_30px_rgba(0,0,0,0.02)] border border-gray-100">
                <summary className="flex items-center justify-between list-none font-bold text-brand-navy text-base md:text-lg pr-2 md:pr-4">
                  {faq.question}
                  <div className="w-7 h-7 md:w-8 md:h-8 rounded-full border border-gray-200 flex items-center justify-center transition-transform group-open:rotate-180 group-open:bg-brand-navy group-open:text-white">
                    <ChevronRight className="w-3.5 h-3.5 md:w-4 md:h-4 rotate-90" />
                  </div>
                </summary>
                <div className="mt-6 md:mt-8 text-gray-500 text-xs md:text-sm leading-relaxed border-t border-gray-100 pt-6 md:pt-8 animate-in transition-all">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Sibling Wooden Work Services for Child Pages */}
      {isWoodenWorkSub && (
        <section className="py-10 md:py-14 px-6 md:px-8 bg-brand-cream/10 border-t border-gray-100">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-6 md:mb-10 space-y-3 md:space-y-4">
              <span className="text-brand-gold font-bold tracking-[0.4em] uppercase text-[11px] md:text-[11px]">Explore More Joinery</span>
              <h2 className="text-3xl md:text-5xl font-serif text-brand-navy font-bold">Related Wooden Work Services</h2>
              <div className="w-24 h-[1px] bg-brand-gold mx-auto"></div>
              <p className="text-gray-500 text-sm max-w-2xl mx-auto">Discover our complementary bespoke carpentry and custom joinery solutions crafted for Dubai homes.</p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {WOODEN_WORK_SUBS.filter(sId => sId !== data.id).map((sId) => {
                const sibling = servicesData[sId];
                if (!sibling) return null;
                return (
                  <Link 
                    key={sId} 
                    to={`/wooden-work/${sId}`}
                    className="bg-white p-5 md:p-6 rounded-2xl md:rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all group flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-10 h-10 md:w-12 md:h-12 bg-blue-50 text-brand-navy rounded-xl flex items-center justify-center mb-4 group-hover:bg-brand-navy group-hover:text-white transition-all">
                        <i className="fa-solid fa-hammer text-brand-gold group-hover:text-white text-lg"></i>
                      </div>
                      <h4 className="text-base md:text-lg font-serif font-bold text-brand-navy group-hover:text-brand-red transition-colors mb-2">{sibling.title.replace(' in Dubai', '')}</h4>
                      <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">{sibling.description}</p>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-brand-gold font-bold uppercase tracking-wider mt-4 group-hover:gap-2.5 transition-all">
                      View Service <ChevronRight className="w-3.5 h-3.5" />
                    </div>
                  </Link>
                );
              })}
            </div>
            <div className="text-center mt-8">
              <Link to="/wooden-work" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-navy hover:text-brand-gold transition-colors">
                <ChevronLeft className="w-4 h-4" /> Back to Wooden Work Overview
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Proof Section */}
      <VerifiedProjects />

      {/* Final CTA */}
      <section className="py-12 md:py-12 px-6 md:px-8">
        <div className="max-w-6xl mx-auto bg-brand-navy rounded-3xl md:rounded-[4rem] p-6 md:p-12 text-center text-white relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-brand-gold/5 blur-3xl rounded-full scale-150"></div>
          <div className="relative z-10 max-w-3xl mx-auto space-y-8 md:space-y-10">
            <h2 className="text-3xl md:text-7xl font-serif font-bold leading-tight">Elite Support for Premier Properties</h2>
            <p className="text-lg md:text-xl text-white/60">Professional technical rescue at your doorstep. We service all major areas in Dubai.</p>
            <div className="flex flex-wrap justify-center gap-4 md:gap-6 pt-4 md:pt-6">
              <a 
                href="tel:+971524524295"
                onClick={() => trackPhoneConversion('Call Direct - Service Detail')}
                data-gtm-label="Call Direct - Service Detail"
                className="w-full sm:w-auto bg-brand-red text-white px-7 md:px-9 py-3 md:py-4 rounded-full font-bold text-sm md:text-lg hover:bg-white hover:text-brand-navy transition-all shadow-2xl flex items-center justify-center gap-4 uppercase tracking-widest cursor-pointer"
              >
                <Phone className="w-5 h-5 md:w-6 md:h-6" /> Call Direct
              </a>
            </div>
          </div>
        </div>
      </section>

      {isAdMode ? <MinimalAdFooter /> : <Footer />}
    </div>
  );
};

export default ServiceDetail;
