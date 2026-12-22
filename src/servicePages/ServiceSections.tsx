/// <reference types="vite/client" />
import React from 'react';
import { Link } from 'react-router-dom';
import { CircleHelp } from 'lucide-react';
import { trackWhatsAppConversion } from '../utils/trackConversion';
import './service.css';
import { CategorySteps, Overview, MoreQuestions, RelatedServices, CategoryQuestions, copyForPath, showDirectoryCard, distinctRelated, type ServiceCopy } from './ServiceAdditions';

// Share dedicated service images between cards and their matching detail pages.
const directoryImages = import.meta.glob<string>('./cards/*.webp', {
  eager: true, import: 'default', query: '?url',
});

export function serviceImage(path: string, original: string) {
  const slug = path.slice(path.lastIndexOf('/') + 1);
  return directoryImages[`./cards/${slug}.webp`] ?? original;
}

type Block = { title: string; text: string };
type Related = { path: string; label: string };
type Package = { name: string; price: string; features: string[]; featured: boolean };
type ServicePage = {
  title: string;
  seoTitle: string;
  description: string;
  intro: string;
  image: string;
  fallback: string;
  specs: string[];
  packages: Package[];
  quoteOnly: boolean;
  quoteTitle: string;
  quote: Block[];
  cta: string;
  whatsapp: string;
  detail?: {
    scopeTitle: string; scope: Block[]; options: Block[]; visit: Block[];
    steps: string[]; handover: string; faq: Block[]; related: Related[];
  };
  directory?: { title: string; items: (Related & { image: string })[]; question: string; answer: string };
};

const byCategory = import.meta.glob<Record<string, ServicePage>>('./*.json', { eager: true, import: 'default' });
export const servicePages: Record<string, ServicePage> = Object.assign({}, ...Object.values(byCategory));

export function messageUrl(message: string) {
  return 'https://wa.me/971524524295?text=' + encodeURIComponent(message);
}

export function fallbackImage(event: React.SyntheticEvent<HTMLImageElement>, fallback: string) {
  const image = event.currentTarget;
  if (image.getAttribute('src') !== fallback) image.src = fallback;
}

function Cards({ items }: { items: Block[] }) {
  return <>{items.map(card => (
    <article className="bg-white rounded-3xl border border-gray-100 p-5 md:p-8" key={card.title}>
      <h3 className="font-serif font-bold text-xl text-brand-navy mb-2">{card.title}</h3>
      <p className="text-gray-600 leading-relaxed">{card.text}</p>
    </article>
  ))}</>;
}

function Pricing({ page }: { page: ServicePage }) {
  return <section id="pricing">
    <p className="eyebrow">Clear Investment</p>
    <h2>Standardized Pricing</h2>
    <div className="offers">
      {page.packages.map(pkg => {
        const label = page.title.replace(/ in Dubai$/, '') + ' — ' + pkg.name;
        const message = 'Hi Home Rescue, please confirm the price, scope, availability and VAT for ' + label + ' in Dubai.\nArea: \nProperty type: ';
        return <article key={pkg.name} className={(pkg.featured ? 'feature ' : '') + (Math.max(pkg.price.length, pkg.name.length) > 14 ? 'long' : '')}>
          {pkg.featured && <span className="badge">Premier Choice</span>}
          <h3>{pkg.name}</h3>
          <p className="amt">{pkg.price}</p>
          <ul>{pkg.features.map(text => <li key={text}>{text}</li>)}</ul>
          <a target="_blank" rel="noopener noreferrer" href={messageUrl(message)}
            aria-label={'Request proposal for ' + label}
            onClick={() => trackWhatsAppConversion('Request Proposal - ' + label)}>Request Proposal</a>
        </article>;
      })}
    </div>
    <p className="terms">{page.quoteOnly
      ? 'No fixed rate shown. Confirm visit charges, materials, VAT and warranty terms before booking.'
      : 'Confirm the scope, VAT and any warranty in writing before booking.'}</p>
  </section>;
}

const stepTitles = ['Inspect & confirm', 'Agree the scope', 'Work on site', 'Check & hand over'];

export function ServiceSections({ page, copy, current }: { page: ServicePage; copy?: ServiceCopy; current: string }) {
  const { detail, directory } = page;
  const cards = directory?.items.filter(item => showDirectoryCard(item.path)) ?? [];
  return <>
    {copy && <Overview copy={copy} previous={page.intro} />}
    {directory && <section className="service-directory">
      <p className="eyebrow">{copy ? cards.length + ' sub-services' : 'Explore services'}</p>
      <h2>{copy ? 'Services in this category' : directory.title}</h2>
      <div className="tiles">
        {cards.map(item => (
          <Link key={item.path} to={item.path}>
            <img loading="lazy" src={serviceImage(item.path, item.image)} alt="" width={520} height={650} onError={e => fallbackImage(e, page.image)} />
             {copy && copyForPath(item.path) ? <>
              {copyForPath(item.path).label} →
              <span className="tile-copy">{copyForPath(item.path).intro}</span>
            </> : item.label}
          </Link>
        ))}
      </div>
      <h3>{directory.question}</h3>
      <p>{directory.answer}</p>
    </section>}
    {directory && copy && <CategorySteps copy={copy} />}
    {detail && <>
      <section className="py-10 md:py-14 px-6 md:px-8 bg-brand-cream/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-6 md:mb-10 space-y-3 md:space-y-4">
            <span className="text-brand-gold font-bold tracking-[0.4em] uppercase text-[11px]">What is Included</span>
            <h2 className="text-3xl md:text-5xl font-serif text-brand-navy font-bold">{detail.scopeTitle}</h2>
            <div className="w-24 h-px bg-brand-gold mx-auto" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8">
            {detail.scope.map(card => <article key={card.title} className="bg-white p-5 md:p-8 rounded-3xl md:rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.03)] border border-gray-100 hover:-translate-y-2 transition-all duration-500 group">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-brand-cream flex items-center justify-center rounded-xl md:rounded-2xl group-hover:bg-brand-navy transition-all mb-6 md:mb-8">
                <i aria-hidden="true" className="fa-solid fa-check-circle text-xl md:text-2xl text-brand-gold group-hover:text-white" />
              </div>
              <h3 className="text-lg md:text-2xl font-serif font-bold text-brand-navy mb-3 md:mb-4">{card.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{card.text}</p>
            </article>)}
          </div>
        </div>
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-4 mt-8"><Cards items={detail.options} /></div>
      </section>
      <section className="py-10 md:py-14 px-6 md:px-8 bg-brand-cream/20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-serif text-brand-navy font-bold mb-5">Preparing for Your Visit in Dubai</h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4"><Cards items={detail.visit} /></div>
        </div>
      </section>
      <section id="paint-steps">
        <h2>{copy ? 'Our approach' : 'Our Service Process'}</h2>
        <div className="wpgrid">
          {detail.steps.map((step, i) => <article key={stepTitles[i]}>
            <b>0{i + 1}</b><h3>{stepTitles[i]}</h3>
            {copy && copy.steps[i] !== step && <p className="svc-step">{copy.steps[i]}</p>}
            <p>{step}</p>
          </article>)}
        </div>
      </section>
    </>}
    <Pricing page={page} />
    {directory && copy && <>
      <RelatedServices copy={copy} />
      <CategoryQuestions copy={copy} />
    </>}
    <section className="py-10 md:py-14 px-4 md:px-8 bg-white">
      <div className="text-center text-brand-navy">
        <h2 className="text-4xl md:text-5xl font-serif font-bold">{page.quoteTitle}</h2>
      </div>
      <div className="mx-auto max-w-4xl mt-6 grid grid-cols-1 lg:grid-cols-2 gap-4"><Cards items={page.quote} /></div>
      {detail && <div className="max-w-4xl mx-auto mt-6">
        <Cards items={[{title:'What to check at handover', text:detail.handover}]} />
      </div>}
    </section>
    {detail && <section className="py-10 md:py-14 px-6 md:px-8 bg-brand-cream/20">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-6 md:mb-10 space-y-4">
          <CircleHelp className="w-12 h-12 md:w-16 md:h-16 text-brand-gold mx-auto opacity-30" />
          <h2 className="text-3xl md:text-5xl font-serif text-brand-navy font-bold">{copy ? 'Frequently asked questions' : 'Frequently Asked'}</h2>
        </div>
        <div className="space-y-4 md:space-y-6">
          {detail.faq.map(item => <details key={page.title + item.title} className="service-faq bg-white rounded-2xl border border-gray-100 px-5 py-4">
            <summary className="font-bold text-brand-navy">{item.title}</summary>
            <p className="pt-3 text-gray-600 leading-relaxed">{item.text}</p>
          </details>)}
          {copy && <MoreQuestions copy={copy} title={page.title} previous={page.intro} />}
        </div>
      </div>
    </section>}
    {detail && copy && <RelatedServices copy={copy} current={current} />}
  </>;
}

export function ServiceEnquiry({page, current}: {page: ServicePage; current: string}) {
  return <>
    <p className="text-lg text-white/80">{page.cta}</p>
    <a className="inline-flex bg-brand-green text-white px-6 py-3 rounded-full font-bold" href={messageUrl(page.whatsapp)}
      target="_blank" rel="noopener noreferrer" onClick={() => trackWhatsAppConversion('Quote - ' + page.title)}>Request a quote on WhatsApp</a>
    {page.detail && <p className="mt-5">Related services{' '}
      {distinctRelated(page.detail.related, current, link => link.path).map((link,i,links) => <React.Fragment key={link.path}>
        {i > 0 && i < links.length - 1 && ' · '}<Link to={link.path} className={i === links.length - 1?'block mx-auto my-4 underline':'underline'}>{link.label}</Link>
      </React.Fragment>)}
    </p>}
  </>;
}

export function CustomerReviews() {
  return <section id="customer-reviews">
    <h2>Customer Reviews</h2>
    <p>Looking for feedback on Home Rescue? Search for the company on Google and check recent reviews for comments on preparation, finish and clean-up.</p>
    <a href="https://www.google.com/search?q=Resqhome+UAE+Dubai+reviews" target="_blank" rel="noopener noreferrer">Find reviews on Google ↗</a>
  </section>;
}
