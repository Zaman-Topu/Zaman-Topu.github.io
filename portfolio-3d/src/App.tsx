import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  about,
  channels,
  footerLinks,
  journey,
  profile,
  projects,
  sections,
  skillGroups,
} from './data/portfolio';
import type { SectionId } from './data/portfolio';

gsap.registerPlugin(ScrollTrigger);

const Scene = lazy(() => import('./scene/Scene'));

type NavigatorWithHints = Navigator & {
  connection?: { saveData?: boolean };
  deviceMemory?: number;
};

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Decide if this device should get the 3D world or the 2D fallback. */
function supports3D(): boolean {
  if (typeof window === 'undefined') return false;
  if (prefersReducedMotion()) return false;
  const nav = navigator as NavigatorWithHints;
  if (nav.connection?.saveData) return false;
  if ((nav.hardwareConcurrency ?? 8) <= 2) return false;
  if ((nav.deviceMemory ?? 8) <= 2) return false;
  try {
    const canvas = document.createElement('canvas');
    return !!(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

function scrollToSection(id: SectionId, smooth = true) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: smooth && !prefersReducedMotion() ? 'smooth' : 'auto', block: 'start' });
  history.replaceState(null, '', `#${id}`);
}

function useIs3D(): boolean {
  const [is3D] = useState<boolean>(() => supports3D());
  return is3D;
}

export default function App() {
  const is3D = useIs3D();
  const rootRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null!);
  const [active, setActive] = useState<SectionId>('home');

  const navigate = useCallback((id: SectionId) => scrollToSection(id), []);

  // Top scroll progress line + active nav link.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${p})`;
      const mid = window.scrollY + window.innerHeight * 0.4;
      let current: SectionId = sections[0].id;
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (el && el.offsetTop <= mid) current = s.id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // GSAP reveals. Skipped when the visitor prefers reduced motion.
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from('[data-hero]', {
        y: 26,
        opacity: 0,
        duration: 0.9,
        stagger: 0.09,
        ease: 'power3.out',
        delay: 0.15,
        clearProps: 'all',
      });
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.from(el, {
          y: 24,
          opacity: 0,
          duration: 0.7,
          ease: 'power2.out',
          clearProps: 'all',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        });
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className={`app ${is3D ? 'mode-3d' : 'mode-2d'}`}>
      <a className="skip" href="#work">
        Skip to work
      </a>

      {is3D && (
        <>
          <div ref={overlayRef} className="node-overlay" aria-hidden="true" />
          <div className="world-layer" aria-hidden="true">
            <Suspense fallback={null}>
              <Scene onNavigate={navigate} overlay={overlayRef} />
            </Suspense>
          </div>
        </>
      )}

      <div className="progress" aria-hidden="true">
        <div ref={progressRef} className="progress__bar" />
      </div>

      <header className="topbar">
        <a className="brand" href="#home" aria-label={`${profile.name} — home`}>
          <span className="brand__mark" aria-hidden="true">
            {profile.monogram}
          </span>
          <span className="brand__slash" aria-hidden="true">
            //
          </span>
          <span className="brand__role">Dossier</span>
        </a>
        <nav className="nav" aria-label="Main">
          <ul>
            {sections.slice(1).map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className={active === s.id ? 'is-active' : ''}
                  aria-current={active === s.id ? 'location' : undefined}
                >
                  {s.label}
                </a>
              </li>
            ))}
            <li>
              <a className="nav__ext" href="https://bugmohol.com" target="_blank" rel="noopener noreferrer">
                Bug Mohol <span aria-hidden="true">↗</span>
              </a>
            </li>
          </ul>
        </nav>
      </header>

      <main>
        {/* ───────────── HERO ───────────── */}
        <section id="home" className="hero" aria-labelledby="hero-title">
          <div className="hero__scrim" aria-hidden="true" />
          <div className="wrap hero__inner">
            <p className="eyebrow" data-hero>
              <span className="pulse" aria-hidden="true" />
              {profile.eyebrow}
            </p>
            <h1 id="hero-title" className="hero__title" data-hero>
              <span>{profile.headlineTop}</span>
              <span className="hero__accent">{profile.headlineBottom}</span>
            </h1>
            <p className="hero__who" data-hero>
              <strong>{profile.name}</strong>
              <span className="mono"> — {profile.role}</span>
            </p>
            <p className="hero__lead" data-hero>
              {profile.lead}
            </p>
            <div className="hero__actions" data-hero>
              <a className="btn btn--solid" href="#work">
                Open case files
                <span aria-hidden="true">↓</span>
              </a>
              <a className="btn btn--ghost" href="https://bugmohol.com" target="_blank" rel="noopener noreferrer">
                Read Bug Mohol <span aria-hidden="true">↗</span>
              </a>
            </div>
            <p className="hero__status" data-hero>
              <span className="mono">STATUS</span> {profile.status}
            </p>
          </div>
          <p className="scroll-hint" aria-hidden="true">
            <span className="scroll-hint__line" />
            {is3D ? 'Scroll to travel the dossier' : 'Scroll to read'}
          </p>
        </section>

        {/* ───────────── ABOUT ───────────── */}
        <section id="about" className="section" aria-labelledby="about-title">
          <div className="wrap">
            <p className="kicker" data-reveal>
              {about.kicker}
            </p>
            <div className="about-grid">
              <figure className="portrait" data-reveal>
                <div className="portrait__frame">
                  <img
                    src={profile.photo}
                    alt={profile.photoAlt}
                    width={800}
                    height={800}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <figcaption>
                  <span className="mono">FIG. 01</span> {profile.shortName} · {profile.location}
                </figcaption>
              </figure>
              <div className="about-copy">
                <h2 id="about-title" className="h2" data-reveal>
                  {about.title}
                </h2>
                {about.paragraphs.map((p) => (
                  <p key={p} className="body" data-reveal>
                    {p}
                  </p>
                ))}
                <dl className="facts" data-reveal>
                  {about.facts.map((f) => (
                    <div key={f.label} className="facts__row">
                      <dt>{f.label}</dt>
                      <dd>{f.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* ───────────── WORK ───────────── */}
        <section id="work" className="section" aria-labelledby="work-title">
          <div className="wrap">
            <p className="kicker" data-reveal>
              // 02 — Case files
            </p>
            <div className="section-head" data-reveal>
              <h2 id="work-title" className="h2">
                Selected work.
              </h2>
              <p className="section-note">Six builds. Each one starts with a real problem.</p>
            </div>
            <div className="cases">
              {projects.map((p) => (
                <article
                  key={p.id}
                  id={p.id}
                  className={`case${p.featured ? ' case--featured' : ''}`}
                  data-reveal
                  aria-labelledby={`${p.id}-name`}
                >
                  <header className="case__bar">
                    <span className="mono case__no">{p.caseNo}</span>
                    <span className="mono case__cat">
                      {p.category} · {p.year}
                    </span>
                  </header>
                  <h3 id={`${p.id}-name`} className="case__name">
                    {p.name}
                  </h3>
                  <p className="case__tagline">{p.tagline}</p>
                  <dl className="case__rows">
                    <div>
                      <dt>Problem</dt>
                      <dd>{p.problem}</dd>
                    </div>
                    <div>
                      <dt>What I did</dt>
                      <dd>{p.did}</dd>
                    </div>
                    <div>
                      <dt>Result</dt>
                      <dd>{p.result}</dd>
                    </div>
                  </dl>
                  <ul className="chips" aria-label="Stack and focus">
                    {p.stack.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                  <footer className="case__foot">
                    <a className="link-arrow" href={p.link} target="_blank" rel="noopener noreferrer">
                      {p.linkLabel} <span aria-hidden="true">↗</span>
                    </a>
                    {p.repo && p.repo !== p.link && (
                      <a className="link-quiet" href={p.repo} target="_blank" rel="noopener noreferrer">
                        Source code <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ───────────── SKILLS ───────────── */}
        <section id="skills" className="section" aria-labelledby="skills-title">
          <div className="wrap">
            <p className="kicker" data-reveal>
              // 03 — Arsenal
            </p>
            <div className="section-head" data-reveal>
              <h2 id="skills-title" className="h2">
                What I work with.
              </h2>
              <p className="section-note">From my own tools, lab practice and study.</p>
            </div>
            <div className="skills-grid">
              {skillGroups.map((g) => (
                <div key={g.name} className="skill-card" data-reveal>
                  <div className="skill-card__head">
                    <span className="mono">$ {g.code}</span>
                    <span className="dots" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                  </div>
                  <h3>{g.name}</h3>
                  <ul className="chips">
                    {g.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="fineprint" data-reveal>
              Tools listed on my previous portfolio. Open-source work is public on{' '}
              <a href="https://github.com/Zaman-Topu" target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
              .
            </p>
          </div>
        </section>

        {/* ───────────── JOURNEY ───────────── */}
        <section id="journey" className="section" aria-labelledby="journey-title">
          <div className="wrap">
            <p className="kicker" data-reveal>
              // 04 — Timeline
            </p>
            <div className="section-head" data-reveal>
              <h2 id="journey-title" className="h2">
                The road so far.
              </h2>
            </div>
            <ol className="timeline">
              {journey.map((j) => (
                <li key={j.title} className="timeline__item" data-reveal>
                  <span className="timeline__year mono">{j.year}</span>
                  <div className="timeline__body">
                    <span className="mono timeline__date">{j.date}</span>
                    <h3>{j.title}</h3>
                    <p>{j.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ───────────── CONTACT ───────────── */}
        <section id="contact" className="section section--contact" aria-labelledby="contact-title">
          <div className="wrap">
            <p className="kicker" data-reveal>
              // 05 — Channel
            </p>
            <div className="contact-grid">
              <div data-reveal>
                <h2 id="contact-title" className="h2">
                  Open a channel.
                </h2>
                <p className="body">
                  For security research, responsible disclosures, collaborations or a question about Bug Mohol, use
                  any link below.
                </p>
                <p className="contact-status">
                  <span className="pulse" aria-hidden="true" />
                  {profile.available}
                </p>
                <a className="btn btn--solid" href="mailto:topu7252@gmail.com">
                  Email me
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
              <ul className="channels">
                {channels.map((c) => (
                  <li key={c.label} data-reveal>
                    <a
                      href={c.href}
                      target={c.href.startsWith('http') ? '_blank' : undefined}
                      rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    >
                      <span className="channels__label mono">{c.label}</span>
                      <span className="channels__value">{c.value}</span>
                      <span className="channels__note">{c.note}</span>
                      <span className="channels__arrow" aria-hidden="true">
                        ↗
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer__inner">
          <p>
            © {new Date().getFullYear()} {profile.name}. Built as an interactive dossier.
          </p>
          <ul className="footer__links">
            {footerLinks.map((l) => (
              <li key={l.label}>
                <a href={l.href} target="_blank" rel="noopener noreferrer">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </footer>
    </div>
  );
}
