import { useRef, useState, useEffect, lazy, Suspense } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { profile, stats, stack, projects, journey } from "./data";
import "./app.css";

const Scene = lazy(() => import("./Scene.jsx"));
gsap.registerPlugin(ScrollTrigger, useGSAP);

/* ============ Loader ============ */
function Loader({ done }) {
  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="loader"
          exit={{ opacity: 0, transition: { duration: 0.6 } }}
        >
          <div className="loader-inner">
            <span className="loader-mono">initializing</span>
            <div className="loader-bar"><motion.div
              className="loader-fill"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.1, ease: [0.7, 0, 0.2, 1] }}
            /></div>
            <span className="loader-name aurora-text">{profile.name}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ============ Cursor glow ============ */
function CursorGlow() {
  const ref = useRef(null);
  useEffect(() => {
    const move = (e) => {
      if (ref.current)
        ref.current.style.transform = `translate(${e.clientX - 200}px, ${e.clientY - 200}px)`;
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);
  return <div className="cursor-glow" ref={ref} aria-hidden />;
}

/* ============ Nav ============ */
function Nav() {
  const [open, setOpen] = useState(false);
  const items = ["work", "stack", "path", "contact"];
  return (
    <motion.nav
      className="nav"
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1.2, duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
    >
      <a href="#top" className="nav-logo">
        <span className="aurora-text">SA</span><span className="nav-dot">/</span>
      </a>
      <button className="nav-burger" onClick={() => setOpen((o) => !o)} aria-label="Menu">
        <span /><span />
      </button>
      <div className={`nav-links ${open ? "open" : ""}`}>
        {items.map((it) => (
          <a key={it} href={`#${it}`} onClick={() => setOpen(false)}>
            <span className="nav-num">{`{ }`}</span>{it}
          </a>
        ))}
        <a href={profile.links.github} target="_blank" rel="noreferrer" className="nav-cta">
          GitHub &#8599;
        </a>
      </div>
    </motion.nav>
  );
}

/* ============ Hero ============ */
function Hero() {
  const { scrollYProgress } = useScroll();
  const yText = useTransform(scrollYProgress, [0, 0.2], [0, -80]);
  const opacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

  const words = profile.role.split(" ");
  return (
    <header className="hero" id="top">
      <div className="hero-canvas">
        <Suspense fallback={<div className="canvas-fallback" />}>
          <Scene />
        </Suspense>
      </div>
      <div className="hero-grid" aria-hidden />
      <motion.div className="hero-content wrap" style={{ y: yText, opacity }}>
        <motion.span
          className="eyebrow"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.3, duration: 0.6 }}
        >
          {profile.location} &middot; available for work
        </motion.span>

        <h1 className="hero-title">
          {words.map((w, i) => (
            <span className="hero-line" key={i}>
              <motion.span
                className={i === 1 ? "aurora-text" : ""}
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ delay: 1.4 + i * 0.12, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              >
                {w}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          className="hero-blurb"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.9, duration: 0.7 }}
        >
          {profile.tagline} I'm <strong>{profile.name}</strong> &mdash; a Laravel &amp; React
          developer who turns real problems into deployed software.
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.1, duration: 0.7 }}
        >
          <a href="#work" className="btn btn-primary">View work</a>
          <a href="#contact" className="btn btn-ghost">Get in touch</a>
        </motion.div>
      </motion.div>

      <motion.div
        className="scroll-hint"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.4 }}
      >
        <span className="mono-tiny">scroll</span>
        <div className="scroll-line"><span /></div>
      </motion.div>
    </header>
  );
}

/* ============ Marquee ============ */
function Marquee() {
  const tags = ["Laravel", "React", "PHP", "WebSockets", "MySQL", "Vue", "Docker", "REST APIs", "Tailwind", "Redis"];
  return (
    <div className="marquee" aria-hidden>
      <div className="marquee-track">
        {[...tags, ...tags].map((t, i) => (
          <span key={i} className="marquee-item">{t}<i>&#10022;</i></span>
        ))}
      </div>
    </div>
  );
}

/* ============ Stats ============ */
function Stats() {
  const ref = useRef(null);
  useGSAP(() => {
    gsap.from(".stat", {
      scrollTrigger: { trigger: ref.current, start: "top 80%" },
      y: 40, opacity: 0, stagger: 0.15, duration: 0.8, ease: "power3.out",
    });
  }, { scope: ref });
  return (
    <section className="stats wrap" ref={ref}>
      {stats.map((s) => (
        <div className="stat" key={s.label}>
          <span className="stat-value aurora-text">{s.value}</span>
          <span className="stat-label">{s.label}</span>
        </div>
      ))}
    </section>
  );
}

/* ============ About ============ */
function About() {
  const ref = useRef(null);
  useGSAP(() => {
    const lines = gsap.utils.toArray(".about-line");
    gsap.from(lines, {
      scrollTrigger: { trigger: ref.current, start: "top 70%" },
      y: 30, opacity: 0, stagger: 0.1, duration: 0.7, ease: "power2.out",
    });
  }, { scope: ref });
  const sentences = profile.blurb.split(". ");
  return (
    <section className="about wrap" ref={ref}>
      <span className="eyebrow about-line">// who</span>
      <p className="about-text">
        {sentences.map((s, i) => (
          <span className="about-line" key={i}>{s}{i < sentences.length - 1 ? ". " : ""}</span>
        ))}
      </p>
    </section>
  );
}

/* ============ Project Card ============ */
function ProjectCard({ p }) {
  const ref = useRef(null);
  const [hover, setHover] = useState(false);
  return (
    <motion.article
      ref={ref}
      className={`project ${p.featured ? "featured" : ""}`}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      style={{ "--accent": p.accent }}
    >
      <div className="project-top">
        <span className="project-index mono-tiny">{p.index}</span>
        <span className="project-year mono-tiny">{p.year}</span>
      </div>
      <div className="project-body">
        <span className="project-kind" style={{ color: p.accent }}>{p.kind}</span>
        <h3 className="project-title">{p.title}</h3>
        <p className="project-summary">{p.summary}</p>
        <div className="project-tech">
          {p.tech.map((t) => <span key={t}>{t}</span>)}
        </div>
      </div>
      <div className="project-links">
        {p.live && <a href={p.live} target="_blank" rel="noreferrer" className="project-link">Live &#8599;</a>}
        <a href={p.repo} target="_blank" rel="noreferrer" className="project-link">Code &#8599;</a>
      </div>
      <motion.div
        className="project-glow"
        animate={{ opacity: hover ? 1 : 0 }}
        transition={{ duration: 0.4 }}
        style={{ background: `radial-gradient(circle at 30% 0%, ${p.accent}22, transparent 70%)` }}
      />
    </motion.article>
  );
}

function Work() {
  const ref = useRef(null);
  useGSAP(() => {
    gsap.from(".work-head > *", {
      scrollTrigger: { trigger: ref.current, start: "top 75%" },
      y: 30, opacity: 0, stagger: 0.12, duration: 0.7, ease: "power2.out",
    });
  }, { scope: ref });
  return (
    <section className="work" id="work" ref={ref}>
      <div className="wrap">
        <div className="work-head">
          <span className="eyebrow">// selected work</span>
          <h2 className="section-title">Things I've <span className="aurora-text">built &amp; shipped</span></h2>
        </div>
        <div className="project-grid">
          {projects.map((p) => <ProjectCard key={p.id} p={p} />)}
        </div>
      </div>
    </section>
  );
}

/* ============ Stack ============ */
function Stack() {
  const ref = useRef(null);
  useGSAP(() => {
    gsap.from(".stack-col", {
      scrollTrigger: { trigger: ref.current, start: "top 75%" },
      y: 40, opacity: 0, stagger: 0.1, duration: 0.7, ease: "power3.out",
    });
  }, { scope: ref });
  return (
    <section className="stack-sec" id="stack" ref={ref}>
      <div className="wrap">
        <span className="eyebrow">// toolkit</span>
        <h2 className="section-title">The stack I reach for</h2>
        <div className="stack-grid">
          {stack.map((s) => (
            <div className="stack-col" key={s.group}>
              <h4 className="stack-group">{s.group}</h4>
              <ul>
                {s.items.map((it) => <li key={it}><span className="stack-bullet" />{it}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ Path / Timeline ============ */
function Path() {
  const ref = useRef(null);
  useGSAP(() => {
    gsap.from(".path-row", {
      scrollTrigger: { trigger: ref.current, start: "top 75%" },
      x: -30, opacity: 0, stagger: 0.12, duration: 0.7, ease: "power2.out",
    });
    gsap.from(".path-spine span", {
      scrollTrigger: { trigger: ref.current, start: "top 70%", end: "bottom 60%", scrub: 1 },
      scaleY: 0, transformOrigin: "top", ease: "none",
    });
  }, { scope: ref });
  return (
    <section className="path" id="path" ref={ref}>
      <div className="wrap">
        <span className="eyebrow">// the path so far</span>
        <h2 className="section-title">From classroom to <span className="aurora-text">production</span></h2>
        <div className="path-list">
          <div className="path-spine"><span /></div>
          {journey.map((j, i) => (
            <div className="path-row" key={i}>
              <span className="path-when mono-tiny">{j.when}</span>
              <div className="path-content">
                <h4>{j.what}</h4>
                <p>{j.where}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ Contact ============ */
function Contact() {
  const ref = useRef(null);
  useGSAP(() => {
    gsap.from(".contact-big span", {
      scrollTrigger: { trigger: ref.current, start: "top 80%" },
      y: "110%", stagger: 0.06, duration: 0.9, ease: "power4.out",
    });
  }, { scope: ref });
  return (
    <section className="contact" id="contact" ref={ref}>
      <div className="wrap">
        <span className="eyebrow">// let's talk</span>
        <h2 className="contact-big">
          {"Let's build".split("").map((c, i) => (
            <span key={i}>{c === " " ? "\u00A0" : c}</span>
          ))}
          <br />
          {"something.".split("").map((c, i) => (
            <span key={i} className="aurora-text">{c}</span>
          ))}
        </h2>
        <div className="contact-actions">
          <a href={`mailto:${profile.email}`} className="btn btn-primary">{profile.email}</a>
          <div className="contact-socials">
            <a href={profile.links.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>
      </div>
      <footer className="footer wrap">
        <span className="mono-tiny">&copy; {new Date().getFullYear()} {profile.name}</span>
        <span className="mono-tiny">Built with React &middot; R3F &middot; GSAP &middot; Framer Motion</span>
      </footer>
    </section>
  );
}

/* ============ App ============ */
export default function App() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 1300);
    return () => clearTimeout(t);
  }, []);
  return (
    <>
      <Loader done={loaded} />
      <CursorGlow />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Stats />
        <About />
        <Work />
        <Stack />
        <Path />
        <Contact />
      </main>
    </>
  );
}
