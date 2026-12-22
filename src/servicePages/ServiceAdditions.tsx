import React from 'react';
import { Link } from 'react-router-dom';
import content from './copy/services.json';
import './additions.css';

export type ServiceCopy = {
  label: string;
  title: string;
  intro: string;
  benefits: string[];
  steps: string[];
  faq: string[][];
  related: string[];
  parent?: string;
  issueTitle?: string;
  issues?: string[];
  scope?: string[];
  overview?: string[];
};

export const serviceCopy: Record<string, ServiceCopy> = content;
export const emirates = ['Dubai', 'Abu Dhabi', 'Sharjah', 'Ajman', 'Ras Al Khaimah', 'Fujairah', 'Umm Al Quwain'];
export const copyForPath = (path: string) => serviceCopy[path.slice(path.lastIndexOf('/') + 1)];
// Consolidate overlapping cards only. All detail routes and their content stay available.
const directoryAliases: Record<string, string> = {
  'drain-unblock': 'drain-unblocking',
  'cctv-drain': 'cctv-drain-check',
  'interlock-stones': 'interlock',
  'pergola-design': 'pergola',
  'gazebo-construction': 'gazebo',
};
const slugOf = (path: string) => path.slice(path.lastIndexOf('/') + 1);
export const showDirectoryCard = (path: string) => !Object.hasOwn(directoryAliases, slugOf(path));

export function distinctRelated<T>(items: T[], current: string, pathOf: (item: T) => string) {
  const key = (path: string) => directoryAliases[slugOf(path)] ?? slugOf(path);
  const seen = new Set([key(current)]);
  return items.filter(item => {
    const id = key(pathOf(item));
    if (seen.has(id)) return false;
    seen.add(id);
    return true;
  });
}

const detailsByCategory = Object.entries(serviceCopy).reduce<Record<string, number>>((counts, [slug, item]) => {
  if (item.parent && showDirectoryCard(slug)) counts[item.parent] = (counts[item.parent] || 0) + 1;
  return counts;
}, {});

const sharedFaq = [
  ['Which areas do you cover?', 'Home Rescue serves residential and commercial clients across all seven emirates: Dubai, Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Fujairah and Umm Al Quwain.'],
  ['How do I book a service?', 'Call +971 52 452 4295, message us on WhatsApp, or send the contact form with your service, location and a short description. Our team will respond to confirm the details.']
];

function Points({items}: {items: string[]}) {
  return <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>;
}

type Props = {copy: ServiceCopy};

export function Overview({copy, previous}: Props & {previous: string}) {
  if (copy.overview) return (
    <section className="svc-add">
      <div className="svc-wrap">
        <p className="kicker">Service overview</p>
        <h2>{copy.label}</h2>
        {copy.overview.map(text => <p key={text}>{text}</p>)}
        <Points items={copy.benefits} />
        <p>{previous}</p>
      </div>
    </section>
  );
  if (!copy.parent || !copy.issues || !copy.scope) return null;
  return (
    <section className="svc-add">
      <div className="svc-wrap">
        <p className="kicker">{copyForPath(copy.parent).label}</p>
        <h2>{copy.issueTitle}</h2>
        <div className="trio">
          <article className="box"><h3>Common issues</h3><Points items={copy.issues} /></article>
          <article className="box"><h3>What the service includes</h3><Points items={copy.scope} /></article>
          <article className="box"><h3>Benefits</h3><Points items={copy.benefits} /></article>
        </div>
      </div>
    </section>
  );
}

export function CategorySteps({copy}: Props) {
  return (
    <section className="svc-add">
      <div className="svc-wrap">
        <p className="kicker">Why choose Home Rescue</p>
        <h2>How the service works</h2>
        <div className="four">
          {copy.steps.map((text, i) => (
            <article className="box" key={text}><strong>{i + 1}</strong><p>{text}</p></article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Question({question, answer}: {question: string; answer: string}) {
  return <details className="service-faq bg-white rounded-2xl border border-gray-100 px-5 py-4">
    <summary className="font-bold text-brand-navy">{question}</summary>
    <p className="pt-3 text-gray-600 leading-relaxed">{answer}</p>
  </details>;
}

function Questions({copy}: Props) {
  return <>{[...copy.faq, ...sharedFaq].map(([question, answer]) =>
    <React.Fragment key={question}><Question question={question} answer={answer} /></React.Fragment>
  )}</>;
}

export function CategoryQuestions({copy}: Props) {
  return (
    <section key={copy.title} className="svc-add faqs">
      <div className="svc-wrap">
        <p className="kicker">FAQ</p>
        <h2>Frequently asked questions</h2>
        <Questions copy={copy} />
      </div>
    </section>
  );
}

export function MoreQuestions({copy, previous, title}: Props & {previous: string; title: string}) {
  const end = previous.indexOf('?') + 1;
  return <React.Fragment key={copy.title}>
    {end > 0 ? <Question question={previous.slice(0, end)} answer={previous.slice(end).trim()} /> : <p>{previous}</p>}
    <details className="svc-extra service-faq bg-white rounded-2xl border border-gray-100 px-5 py-4">
      <summary className="font-bold text-brand-navy">More questions about {title}</summary>
      <Questions copy={copy} />
    </details>
  </React.Fragment>;
}

export function RelatedServices({copy, current = ''}: Props & {current?: string}) {
  if (!copy.parent) return (
    <section className="svc-add">
      <div className="svc-wrap">
        <p className="kicker">Related services</p>
        <h2>Other services</h2>
        <div className="trio">
          {copy.related.map(path => (
            <Link key={path} className="box" to={path}>
              <h3>{copyForPath(path).label}</h3>
              <span className="count">{detailsByCategory[path]} sub-services</span>
            </Link>
          ))}
        </div>
        <p className="coverage">Available across the UAE: <strong>{copy.label} in Dubai</strong> · <a href="#service-locations">Locations</a></p>
      </div>
    </section>
  );
  const category = copyForPath(copy.parent).label;
  return (
    <section className="svc-add">
      <div className="svc-wrap">
        <div className="pair">
          <article className="box">
            <h3>Related services</h3>
            <div className="linklist">{distinctRelated(copy.related, current, path => path).map(path => <Link key={path} to={path}>{copyForPath(path).label}</Link>)}</div>
            <Link className="parent" to={copy.parent}>{category} →</Link>
          </article>
          <article className="box">
            <h3>Available across the UAE</h3>
            <div className="linklist">
              <Link to={copy.parent}>{category} in Dubai</Link>
              {emirates.map(area => <span key={area}>{area}</span>)}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
