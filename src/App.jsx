import { useEffect, useRef, useState } from 'react';
import Torn from './components/Torn';
import { useReveal, useScrollVar } from './hooks/useMotion';
import {
  ABOUT,
  EDUCATION,
  EXPERIENCE,
  IDENTITY,
  PHOTOS,
  PROJECTS,
  SERVICES,
  SKILLS,
  SOCIALS,
} from './data/portfolio';

function Nav() {
  return (
    <nav className="nav">
      <a href="#top" className="nav-logo">
        {IDENTITY.brand}
        <span>.</span>
        {IDENTITY.brandSuffix}
      </a>
      <div className="nav-links">
        {[
          ['about', 'About'],
          ['work', 'Work'],
          ['services', 'Services'],
          ['contact', 'Contact'],
        ].map(([id, label]) => (
          <a key={id} href={`#${id}`}>
            {label}
          </a>
        ))}
      </div>
      <a href="#contact" className="nav-cta">
        Hire me →
      </a>
    </nav>
  );
}

function Hero() {
  return (
    <header id="top" className="hero">
      <div className="hero-top">
        <div>
          <p className="hero-kicker">{IDENTITY.kicker}</p>
          <h1 className="hero-head">
            I build full-stack apps <br />
            &amp; AI that solve real problems.
          </h1>
        </div>
        <p className="hero-status">
          <span className="dot" /> {IDENTITY.heroStatus}
        </p>
      </div>

      <div className="hero-stage">
        <svg
          className="hero-word"
          viewBox="0 0 1200 300"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
        >
          <defs>
            <path
              id="hero-curve"
              d="M -680 324 L -383 270 Q 600 90 1583 270 L 1880 324"
            />
          </defs>
          <g transform="translate(600 0) scale(0.6 1) translate(-600 0)">
            <text>
              <textPath href="#hero-curve" startOffset="50%" textAnchor="middle">
                PORTFOLIO
              </textPath>
            </text>
          </g>
        </svg>
        <img
          className="hero-figure"
          src={PHOTOS.heroCutout}
          alt={IDENTITY.name}
          width={1060}
          height={1805}
          fetchPriority="high"
          decoding="async"
          draggable={false}
        />
      </div>

      <div className="hero-bottom">
        <div className="hero-cta-block">
          <p className="hero-sub">{IDENTITY.heroSub}</p>
          <div className="hero-ctas">
            <a className="btn red" href="#contact">
              Get in touch →
            </a>
            <a className="hero-link" href="#work">
              See my work
            </a>
          </div>
        </div>
        <div className="hero-sign">
          <b>{IDENTITY.name}</b>
          <span>{IDENTITY.heroSignSub}</span>
        </div>
      </div>
    </header>
  );
}

function Hello() {
  return (
    <section id="about" className="hello">
      <div className="hello-left reveal">
        <div className="select-box">
          <i className="h tl" />
          <i className="h tr" />
          <i className="h bl" />
          <i className="h br" />
          <i className="h tm" />
          <i className="h bm" />
          <i className="h ml" />
          <i className="h mr" />
          <div className="id-card">
            <div className="id-top">
              <span className="dot" /> {IDENTITY.heroStatus}
            </div>
            <div className="id-photo">
              <img
                src={PHOTOS.idCard}
                alt={IDENTITY.name}
                width={720}
                height={827}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="id-name">{IDENTITY.name}</div>
            <div className="id-role">{IDENTITY.roleShort}</div>
            <a className="id-cv" href={IDENTITY.cvHref} download>
              Download CV ↓
            </a>
          </div>
          <span className="select-label">{IDENTITY.idFileLabel}</span>
        </div>
      </div>

      <div className="hello-mid reveal">
        <h2 className="display">HELLO</h2>
        <p className="lead">{ABOUT.lead}</p>
        {ABOUT.paragraphs.map((text, idx) => (
          <p key={idx}>{text}</p>
        ))}

        <h3 className="display sm">EDUCATION</h3>
        {EDUCATION.map((item) => (
          <div className="entry" key={item.title}>
            <span className="when">{item.when}</span>
            <strong>{item.title}</strong>
            <span>{item.sub}</span>
          </div>
        ))}
      </div>

      <div className="hello-right reveal">
        <h3 className="display sm">SKILLS</h3>
        <div className="skill-tiles">
          {SKILLS.map((skill, idx) => (
            <span
              key={skill.name}
              className="tile"
              style={{ background: skill.bg ?? '#fff', '--i': idx }}
              aria-label={skill.name}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d={skill.path} fill={skill.color} />
              </svg>
              <span className="tile-tip">{skill.name}</span>
            </span>
          ))}
        </div>

        <h3 className="display sm">EXPERIENCE</h3>
        {EXPERIENCE.map((item) => (
          <div className="entry" key={item.title}>
            <span className="when">{item.when}</span>
            <strong>{item.title}</strong>
            <span>{item.sub}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function NameBand() {
  return (
    <div className="band-wrap name-band" aria-hidden="true">
      <Torn seed={7} depth={22} className="band-paper">
        <Torn seed={19} depth={14} className="band name-grid">
          <div className="band-rows">
            <div className="sticker s1">{IDENTITY.sticker1}</div>
            <div className="marquee-tilt">
              <div className="marquee">
                <span>{IDENTITY.marqueeText}</span>
                <span>{IDENTITY.marqueeText}</span>
              </div>
            </div>
            <div className="marquee-tilt rev">
              <div className="marquee outline">
                <span>{IDENTITY.marqueeText}</span>
                <span>{IDENTITY.marqueeText}</span>
              </div>
            </div>
            <div className="sticker s2">{IDENTITY.sticker2}</div>
          </div>
          <div className="cutout">
            <Torn
              seed={88}
              depth={10}
              className="cutout-red reveal"
              style={{ '--tilt': '0deg' }}
            >
              <img
                src={PHOTOS.marqueeCutout}
                alt=""
                width={800}
                height={1066}
                loading="lazy"
                decoding="async"
              />
            </Torn>
            <span className="pin" />
          </div>
        </Torn>
      </Torn>
    </div>
  );
}

function Polaroid({ project, index, onOpen, big }) {
  const tilt = big ? 0 : [-1.6, 1.2, -0.8, 1.8, -1.2, 0.9][index % 6];
  return (
    <button
      type="button"
      className={`polaroid reveal${big ? ' big' : ''}`}
      style={{ '--tilt': `${tilt}deg`, '--d': `${(index % 4) * 90}ms` }}
      onClick={(e) => onOpen(project, e.currentTarget)}
    >
      <span className="tape" />
      <span className="shot">
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.name} screenshot`}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <span className="shot-empty">{project.name}</span>
        )}
        {project.draft && <span className="draft-stamp">Draft</span>}
      </span>
      <span className="pol-meta">
        <span className="pol-name">{project.name}</span>
        <span className="pol-cat">
          {project.cat === 'client' ? 'Client' : 'Personal'} · {project.year}
        </span>
      </span>
      {big && <span className="pol-desc">{project.desc}</span>}
      <span className="pol-tech">
        {project.tech.slice(0, 4).map((t) => (
          <em key={t}>{t}</em>
        ))}
      </span>
    </button>
  );
}

function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div
      className="modal"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={project.name}
    >
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <button
          ref={closeRef}
          type="button"
          className="sheet-x"
          onClick={onClose}
          aria-label="Close"
        >
          ✕
        </button>
        {project.image && (
          <img
            className="sheet-img"
            src={project.image}
            alt={`${project.name} screenshot`}
          />
        )}
        <div className="sheet-body">
          <span className="pol-cat">
            {project.cat === 'client' ? 'Client project' : 'Personal project'} ·{' '}
            {project.year}
          </span>
          <h3 className="display sm">{project.name}</h3>
          <p>{project.desc}</p>
          <div className="pol-tech">
            {project.tech.map((t) => (
              <em key={t}>{t}</em>
            ))}
          </div>
          <div className="sheet-links">
            {project.url && (
              <a
                className="btn red"
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                View project ↗
              </a>
            )}
            {project.repo && (
              <a
                className="btn"
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
              >
                Source code ↗
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Work() {
  const [selected, setSelected] = useState(null);
  const openerRef = useRef(null);
  const featured = PROJECTS.filter((p) => p.featured);
  const others = PROJECTS.filter((p) => !p.featured);

  useReveal([others.length]);

  const handleOpen = (project, triggerEl) => {
    openerRef.current = triggerEl;
    setSelected(project);
  };

  const handleClose = () => {
    setSelected(null);
    requestAnimationFrame(() => openerRef.current?.focus());
  };

  return (
    <section id="work" className="work">
      <div className="sec-head reveal">
        <h2 className="display">THE WORK</h2>
        <span className="count">{PROJECTS.length} projects</span>
      </div>

      <div className="featured">
        {featured.map((project, idx) => (
          <Polaroid
            key={project.id}
            project={project}
            index={idx}
            big
            onOpen={handleOpen}
          />
        ))}
      </div>

      {others.length > 0 && (
        <div className="grid">
          {others.map((project, idx) => (
            <Polaroid
              key={project.id}
              project={project}
              index={idx}
              onOpen={handleOpen}
            />
          ))}
        </div>
      )}

      {selected && <ProjectModal project={selected} onClose={handleClose} />}
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="services">
      <div className="sec-head reveal">
        <h2 className="display">WHAT I DO</h2>
      </div>
      <ol className="index">
        {SERVICES.map((svc, idx) => (
          <li
            key={svc.title}
            className="reveal"
            style={{ '--d': `${idx * 80}ms` }}
          >
            <span className="num">{String(idx + 1).padStart(2, '0')}</span>
            <div className="svc-main">
              <h3>
                {svc.title}
                {svc.isNew && <span className="new">New</span>}
              </h3>
              <p>{svc.desc}</p>
            </div>
            <ul>
              {svc.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}

function NoteForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setSent(false);
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();
    if (!name || !email || !message) {
      setError('Please fill in all three fields.');
      setSent(false);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      setSent(false);
      return;
    }
    setError('');
    setSent(true);
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    window.location.href = `mailto:${IDENTITY.email}?subject=Portfolio%20enquiry&body=${encodeURIComponent(
      body,
    )}`;
  };

  return (
    <form className="note reveal" onSubmit={handleSubmit} noValidate>
      <span className="tape" />
      <label>
        Your name
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          autoComplete="name"
        />
      </label>
      <label>
        Email
        <input
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          autoComplete="email"
        />
      </label>
      <label>
        Message
        <textarea
          name="message"
          rows={4}
          value={form.message}
          onChange={handleChange}
        />
      </label>
      {error && (
        <p className="form-err" role="alert">
          {error}
        </p>
      )}
      {sent && (
        <p className="form-ok" role="status">
          Opening your email app with your message…
        </p>
      )}
      <button className="btn red" type="submit">
        Send message →
      </button>
    </form>
  );
}

function Contact() {
  const tilts = [-3, 2, -1, 3, -2];
  return (
    <div className="band-wrap contact-wrap">
      <Torn seed={41} depth={22} bottom={false} className="band-paper">
        <Torn seed={53} depth={14} bottom={false} className="band contact">
          <section id="contact" className="contact-inner">
            <div className="contact-left reveal">
              <div className="talk-row">
                <h2 className="display huge">
                  LET&apos;S
                  <br />
                  TALK
                  <span className="red">.</span>
                </h2>
                <figure className="mini-pol">
                  <span className="tape" />
                  <img
                    src={PHOTOS.miniPolaroid}
                    alt={IDENTITY.name}
                    width={800}
                    height={1066}
                    loading="lazy"
                    decoding="async"
                  />
                  <figcaption>say hi!</figcaption>
                </figure>
              </div>
              <p>
                Got an idea, a project that needs a developer, or a team looking
                for an enthusiastic builder? Tell me what you&apos;re working on —
                I reply to every message.
              </p>
              <a className="mail" href={`mailto:${IDENTITY.email}`}>
                {IDENTITY.email}
              </a>
              <div className="socials">
                {SOCIALS.map((social, idx) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ '--tilt': `${tilts[idx % tilts.length]}deg` }}
                  >
                    {social.name}
                  </a>
                ))}
              </div>
            </div>
            <NoteForm />
          </section>
          <footer className="foot">
            <span>© 2026 {IDENTITY.name}</span>
            <span>{IDENTITY.roleShort}</span>
          </footer>
        </Torn>
      </Torn>
    </div>
  );
}

function WhatsAppFloat() {
  const href = `https://wa.me/${IDENTITY.whatsappNumber}?text=${encodeURIComponent(
    IDENTITY.whatsappMessage,
  )}`;
  return (
    <a
      className="wa-float"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with me on WhatsApp"
    >
      <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true" fill="currentColor">
        <path d="M16.04 3C8.86 3 3.04 8.82 3.04 16c0 2.29.6 4.53 1.74 6.5L3 29l6.68-1.75A12.95 12.95 0 0 0 16.04 29C23.22 29 29 23.18 29 16S23.22 3 16.04 3Zm0 23.8c-1.95 0-3.86-.52-5.53-1.51l-.4-.24-3.96 1.04 1.06-3.86-.26-.4A10.77 10.77 0 0 1 5.2 16c0-5.98 4.86-10.84 10.84-10.84 5.97 0 10.8 4.86 10.8 10.84 0 5.97-4.83 10.8-10.8 10.8Zm5.94-8.09c-.33-.16-1.93-.95-2.23-1.06-.3-.11-.52-.16-.74.16-.22.33-.85 1.06-1.04 1.28-.19.22-.38.25-.71.08-.33-.16-1.38-.51-2.63-1.62-.97-.87-1.63-1.94-1.82-2.27-.19-.33-.02-.5.14-.67.15-.15.33-.38.49-.57.16-.19.22-.33.33-.55.11-.22.05-.41-.03-.57-.08-.16-.74-1.78-1.01-2.44-.27-.64-.54-.55-.74-.56h-.63c-.22 0-.57.08-.87.41-.3.33-1.14 1.11-1.14 2.71s1.17 3.15 1.33 3.36c.16.22 2.3 3.51 5.57 4.92.78.34 1.39.54 1.86.69.78.25 1.49.21 2.05.13.63-.09 1.93-.79 2.2-1.55.27-.76.27-1.42.19-1.55-.08-.14-.3-.22-.63-.38Z" />
      </svg>
      <span className="wa-tip">Chat on WhatsApp</span>
    </a>
  );
}

export default function App() {
  useReveal();
  useScrollVar();

  return (
    <div className="paper">
      <Nav />
      <Hero />
      <main>
        <Hello />
        <NameBand />
        <Work />
        <Services />
      </main>
      <Contact />
      <WhatsAppFloat />
    </div>
  );
}
