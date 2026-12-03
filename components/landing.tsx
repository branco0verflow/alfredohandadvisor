'use client';
import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUp, ArrowUpRight, Building2, ChartNoAxesCombined, Compass, Globe2, Instagram, MapPin, Menu, Plus, X } from 'lucide-react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { content, instagram, sobha, type Language } from '@/lib/content';
import LeadForm from './lead-form';

const anchors = ['inicio','oportunidades','sobre-mi','preguntas'];
const icons = [Building2, ChartNoAxesCombined, Compass];
const stripIcons = [Compass, Building2, Globe2];
function Brand() {return <span className="brand"><svg width="44" height="44" viewBox="0 0 44 44" fill="none" aria-hidden="true"><rect x=".5" y=".5" width="43" height="43" rx="2" stroke="currentColor" opacity=".5"/><path d="M7 32 16 11l9 21M10 26h12M28 12v20m9-20v20M28 22h9" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round"/></svg><span><strong>ALFREDO HAND</strong><small>REAL ESTATE ADVISORY</small></span></span>}
export default function Landing() {
  const [language, setLanguage] = useState<Language>('es');
  const [heroVideoPlaying, setHeroVideoPlaying] = useState(false);
  const [menu, setMenu] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const root = useRef<HTMLDivElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const t = content[language];
  useEffect(() => {const frame = requestAnimationFrame(() => {try {const saved = localStorage.getItem('ah-language'); if(saved === 'en' || saved === 'es') { document.documentElement.lang = saved; setLanguage(saved); }} catch {}}); return () => cancelAnimationFrame(frame);}, []);
  function changeLanguage(value: Language) {setLanguage(value); document.documentElement.lang = value; try {localStorage.setItem('ah-language',value);} catch {} }
  useEffect(() => {if (!menu) return; const close = (e: KeyboardEvent) => {if(e.key === 'Escape') {setMenu(false); menuButton.current?.focus();}}; window.addEventListener('keydown',close);return () => window.removeEventListener('keydown',close);}, [menu]);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-hero]', {y:22, opacity:0, duration:.95, stagger:.12, ease:'power3.out', clearProps:'transform,opacity'});
        gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach(el => {
          gsap.from(el, {y:28, opacity:0, duration:.8, ease:'power2.out', clearProps:'transform,opacity', scrollTrigger:{trigger:el,start:'top 94%',once:true}});
        });
      });
    }, root);
    return () => {mm.revert();ctx.revert();};
  }, []);
  useEffect(() => {ScrollTrigger.refresh();}, [language, openFaq]);
  return <div ref={root}>
    <a className="skip-link" href="#main">{t.skip}</a>
    <header className="site-header"><div className="shell header-inner">
      <a href="#inicio" aria-label="Alfredo Hand · Home" onClick={()=>setMenu(false)}><Brand/></a>
      <nav className="desktop-nav" aria-label={language==='es'?'Navegación principal':'Main navigation'}>{t.nav.map((name,i)=><a key={anchors[i]} href={`#${anchors[i]}`}>{name}</a>)}</nav>
      <div className="header-actions"><div className="language-switch" role="group" aria-label={t.language}><button lang="es" type="button" aria-pressed={language==='es'} onClick={()=>changeLanguage('es')}>ES</button><span>/</span><button lang="en" type="button" aria-pressed={language==='en'} onClick={()=>changeLanguage('en')}>EN</button></div><a className="button button-outline desktop-contact" href="#contacto">{t.contact}<ArrowUpRight size={16}/></a><button ref={menuButton} type="button" className="menu-toggle" aria-expanded={menu} aria-controls="mobile-nav" aria-label={menu?t.close:t.menu} onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button></div>
    </div><nav id="mobile-nav" className={`mobile-nav ${menu?'is-open':''}`} aria-label={language==='es'?'Navegación móvil':'Mobile navigation'}>{t.nav.map((name,i)=><a key={anchors[i]} href={`#${anchors[i]}`} onClick={()=>setMenu(false)}>{name}<ArrowUpRight size={17}/></a>)}<a href="#contacto" onClick={()=>setMenu(false)}>{t.contact}<ArrowUpRight size={17}/></a></nav></header>
    <main id="main">
      <section className="hero" id="inicio"><video
        className="hero-art"
        src="/video/alfredo.mp4"
        poster="/images/paraguay.png"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
        data-playing={heroVideoPlaying}
        onPlaying={() => setHeroVideoPlaying(true)}
        onWaiting={() => setHeroVideoPlaying(false)}
        onError={() => setHeroVideoPlaying(false)}
      /><div className="hero-shade"/><div className="shell hero-inner"><div className="hero-copy"><p className="eyebrow hero-location" data-hero><MapPin size={15}/>{t.hero.eyebrow}</p><h1 data-hero>{t.hero.title[0]}<br/><em>{t.hero.title[1]}</em></h1><p className="hero-description" data-hero>{t.hero.text}</p><div className="hero-actions" data-hero><a className="button button-gold" href="#oportunidades">{t.hero.cta}<ArrowUpRight size={19}/></a><a className="text-link" href="#sobre-mi">{t.hero.second}<ArrowRight size={16}/></a></div></div><div className="hero-bottom" data-hero><span><i/> {t.hero.note}</span><a href="#oportunidades" className="scroll-link">{t.hero.scroll}<ArrowDown size={15}/></a></div></div></section>
      <div className="value-strip"><div className="shell grid grid-cols-1 sm:grid-cols-3">{t.strip.map((item,i)=>{const Icon=stripIcons[i];return <div className="strip-item" key={i}><Icon size={20} strokeWidth={1.5}/><span>{item}</span></div>})}</div></div>
      <section className="shell section" id="oportunidades"><div className="section-heading" data-reveal><div><p className="eyebrow">{t.opportunities.tag}</p><h2>{t.opportunities.title}</h2></div><p className="section-intro">{t.opportunities.text}</p></div><div className="grid gap-4 md:grid-cols-3">{t.opportunities.cards.map((item,i)=>{const Icon=icons[i];return <article key={i} className="opportunity-card" data-reveal><div className={`card-art art-${i}`} aria-hidden="true"/><div className="card-top"><Icon size={25} strokeWidth={1.4}/><span>0{i+1}</span></div><div className="card-content"><h3>{item.title}</h3><p>{item.desc}</p><a href="#contacto" className="text-link">{t.opportunities.more}<ArrowUpRight size={17}/></a></div></article>})}</div>
        <section id="paraguay" aria-labelledby="paraguay-title" className="mt-12 grid overflow-hidden rounded-sm border border-white/15 bg-[#181d19] md:mt-16 md:grid-cols-2" data-reveal>
          <div className="p-7 sm:p-10 lg:p-14">
            <h3 id="paraguay-title" className="font-[Palatino_Linotype,Palatino,Georgia,serif] text-[clamp(2.25rem,4.5vw,4.5rem)] leading-[1.03] tracking-tight">
              {t.paraguay.title} <em className="block text-[var(--gold)]">Paraguay</em>
            </h3>
            <p className="section-intro mt-5">{t.paraguay.text}</p>
            <a className="button button-outline mt-7" href="#contacto">{t.paraguay.cta}<ArrowUpRight size={17}/></a>
          </div>
          <div className="relative aspect-[1151/665] md:aspect-auto">
            <Image
              src="/images/paraguay.png"
              alt={t.paraguay.imageAlt}
              fill
              sizes="(min-width: 1304px) 620px, (min-width: 768px) 50vw, 100vw"
              className="object-cover object-[55%_center]"
            />
          </div>
        </section>
      </section>
      <section className="about-section" id="sobre-mi"><div className="shell section about-grid"><div className="about-visual" data-reveal><div className="about-photo" role="img" aria-label={language==='es'?'Vista nocturna de la arquitectura de Dubái':'Dubai architecture at night'}/><div className="photo-mark"><span>AH</span><small>{t.about.caption}</small></div></div><div className="about-copy" data-reveal><p className="eyebrow">{t.about.tag}</p><h2>{t.about.title}</h2><p className="about-lead">{t.about.intro}</p><p className="section-intro">{t.about.text}</p><div className="credentials">{t.about.credentials.map(([label,value])=><div key={label}><small>{label}</small><span>{value}</span></div>)}</div><div className="about-links"><a className="text-link" href={sobha} target="_blank" rel="noopener noreferrer">{t.about.link}<ArrowUpRight size={17}/></a><a className="text-link" href={instagram} target="_blank" rel="noopener noreferrer"><Instagram size={17}/>{t.about.social}</a></div></div></div></section>
      <section className="shell section" id="proceso"><div className="section-heading" data-reveal><div><p className="eyebrow">{t.process.tag}</p><h2>{t.process.title}</h2></div></div><div className="grid gap-6 md:grid-cols-3">{t.process.steps.map((step,i)=><article className="step" key={i} data-reveal><span className="step-number">0{i+1}<span/></span><h3>{step.title}</h3><p>{step.desc}</p></article>)}</div></section>
      <section className="faq-section" id="preguntas"><div className="shell section faq-grid"><div data-reveal><p className="eyebrow">{t.faq.tag}</p><h2>{t.faq.title}</h2><p className="section-intro mt-5">{t.faq.intro}</p></div><div className="faq-list" data-reveal>{t.faq.items.map((item,i)=><div className={`faq-item ${openFaq===i?'active':''}`} key={i}><h3><button type="button" aria-expanded={openFaq===i} aria-controls={`faq-answer-${i}`} id={`faq-button-${i}`} onClick={()=>setOpenFaq(openFaq===i?null:i)}><span>{item.q}</span><Plus size={21} strokeWidth={1.5}/></button></h3><div className="faq-answer" id={`faq-answer-${i}`} role="region" aria-labelledby={`faq-button-${i}`} hidden={openFaq!==i}><p>{item.a}</p></div></div>)}</div></div></section>
      <section className="contact-section" id="contacto"><div className="shell section contact-grid"><div className="contact-copy" data-reveal><p className="eyebrow">{t.form.tag}</p><h2>{t.form.title}</h2><p className="section-intro mt-6">{t.form.intro}</p><div className="contact-detail"><MapPin size={19}/>{t.form.location}</div><a className="contact-detail" href={instagram} target="_blank" rel="noopener noreferrer"><Instagram size={19}/>@apatheiasoul<ArrowUpRight size={15}/></a><p className="form-hint mt-4">{t.form.direct}</p></div><div data-reveal><LeadForm language={language}/></div></div></section>
    </main>
    <footer className="site-footer"><div className="shell"><div className="footer-top"><a href="#inicio"><Brand/></a><span>{t.footer.tagline}</span><a href={instagram} className="social-icon" aria-label="Instagram" target="_blank" rel="noopener noreferrer"><Instagram size={20}/></a></div><div className="footer-bottom"><p>© {new Date().getFullYear()} Alfredo Hand. {t.footer.rights}<br/>{t.footer.disclaimer}</p><a href="https://web3forms.com/privacy" target="_blank" rel="noopener noreferrer">{t.footer.privacy}</a><a className="back-top" href="#inicio">{t.footer.top}<ArrowUp size={15}/></a></div></div></footer>
  </div>;
}
