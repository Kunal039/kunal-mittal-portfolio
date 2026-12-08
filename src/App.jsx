import { useEffect, useState } from "react";
import {
  profile,
  education,
  skills,
  projects,
  moreProjects,
  publication,
  patents,
  achievements,
} from "./data";

const nav = [
  ["About", "about"],
  ["Skills", "skills"],
  ["Projects", "projects"],
  ["Research", "research"],
  ["Patents", "patents"],
  ["Education", "education"],
  ["Contact", "contact"],
];

const facts = [
  ["1", "app live on Google Play"],
  ["1", "IEEE-published paper"],
  ["3", "published patents"],
  [String(projects.length + moreProjects.length), "projects built"],
];

// Fade sections in as they scroll into view.
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

// Highlight the nav link for the section currently on screen.
function useActiveSection() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    nav.forEach(([, id]) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return active;
}

function Section({ id, num, title, children, className = "" }) {
  return (
    <section id={id} className={`section ${className}`}>
      <div className="wrap reveal">
        <p className="eyebrow">
          <span>{num}</span> {title}
        </p>
        {children}
      </div>
    </section>
  );
}

function ProjectLinks({ p }) {
  if (!p.link && !p.repo) return null;
  return (
    <div className="project-links">
      {p.link && (
        <a href={p.link} target="_blank" rel="noreferrer" className="project-link">
          {p.linkLabel || "Live site"} ↗
        </a>
      )}
      {p.repo && (
        <a href={p.repo} target="_blank" rel="noreferrer" className="project-link quiet">
          Code on GitHub ↗
        </a>
      )}
    </div>
  );
}

export default function App() {
  useReveal();
  const active = useActiveSection();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className={`site-header ${scrolled ? "scrolled" : ""}`}>
        <div className="wrap header-inner">
          <a href="#top" className="brand">
            Kunal<span>.</span>
          </a>
          <nav aria-label="Main">
            {nav.map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                className={active === id ? "active" : ""}
              >
                {label}
              </a>
            ))}
          </nav>
          <a className="header-cta" href={profile.resume} target="_blank" rel="noreferrer">
            Resume
          </a>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="wrap hero-grid">
            <div className="hero-text">
              <p className="hero-kicker">
                {profile.location} · Batch of 2028
              </p>
              <h1>
                Hi, I'm Kunal. I build software that
                <em> people actually use.</em>
              </h1>
              <p className="hero-sub">
                Computer Science student at Chandigarh University, working
                across full-stack, mobile and machine learning — from a Play
                Store app to an IEEE paper.
              </p>
              <div className="hero-actions">
                <a className="btn btn-solid" href="#projects">
                  See my work
                </a>
                <a className="btn btn-line" href={`mailto:${profile.email}`}>
                  Get in touch
                </a>
              </div>
              <p className="hero-links">
                <a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
                <a href={profile.resume} target="_blank" rel="noreferrer">Resume (PDF) ↗</a>
              </p>
            </div>
            <figure className="hero-photo">
              <img src={profile.photo} alt={profile.name} />
              <figcaption>
                <span className="status-dot" /> Open to internships
              </figcaption>
            </figure>
          </div>

          <div className="wrap">
            <ul className="facts">
              {facts.map(([n, label]) => (
                <li key={label}>
                  <strong>{n}</strong>
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Section id="about" num="01" title="About">
          <div className="about-grid">
            <h2 className="section-title">
              Curious engineer, building end to end.
            </h2>
            <div>
              {profile.summary.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </Section>

        <Section id="skills" num="02" title="Skills" className="tinted">
          <h2 className="section-title">Tools I reach for</h2>
          <div className="skills-grid">
            {skills.map(([label, items]) => (
              <div key={label} className="skill-group">
                <h3>{label}</h3>
                <ul className="chips">
                  {items.split(", ").map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="projects" num="03" title="Projects">
          <h2 className="section-title">Selected work</h2>
          <div className="projects">
            {projects.map((p, i) => (
              <article key={p.title} className="project">
                <div className="project-head">
                  <span className="project-num">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {p.meta && <span className="project-meta">{p.meta}</span>}
                </div>
                <h3>{p.title}</h3>
                <p className="project-sub">{p.subtitle}</p>
                <ul className="project-points">
                  {p.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                <div className="project-foot">
                  <ul className="chips small">
                    {p.stack.split(", ").map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                  <ProjectLinks p={p} />
                </div>
              </article>
            ))}
          </div>

          <h3 className="more-title">More projects</h3>
          <div className="more-projects">
            {moreProjects.map((p) => (
              <article key={p.title} className="mini">
                <p className="mini-meta">{p.meta}</p>
                <h4>{p.title}</h4>
                <p className="mini-sub">{p.subtitle}</p>
                <p className="mini-summary">{p.summary}</p>
                <p className="mini-stack">{p.stack}</p>
                <ProjectLinks p={p} />
              </article>
            ))}
          </div>
        </Section>

        <Section id="research" num="04" title="Research" className="tinted">
          <h2 className="section-title">Publication</h2>
          <a className="paper" href={publication.link} target="_blank" rel="noreferrer">
            <span className="paper-tag">IEEE Xplore</span>
            <h3>{publication.title}</h3>
            <p>
              {publication.authors.split("K. Mittal")[0]}
              <strong>K. Mittal</strong>
              {publication.authors.split("K. Mittal")[1]}
            </p>
            <p className="paper-meta">
              {publication.venue} · {publication.date}
            </p>
            <span className="paper-cta">Read the paper ↗</span>
          </a>
        </Section>

        <Section id="patents" num="05" title="Patents & awards">
          <div className="two-col">
            <div>
              <h2 className="section-title">Patents</h2>
              <ol className="list">
                {patents.map((p) => (
                  <li key={p.title}>
                    <span className="list-title">{p.title}</span>
                    <span className="list-date">Published {p.date}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h2 className="section-title">Awards</h2>
              <ol className="list">
                {achievements.map((a) => (
                  <li key={a.title}>
                    <span className="list-title">{a.title}</span>
                    <span className="list-date">{a.when}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Section>

        <Section id="education" num="06" title="Education" className="tinted">
          <h2 className="section-title">Education</h2>
          <ol className="timeline">
            {education.map((e) => (
              <li key={e.degree}>
                <span className="list-date">{e.period}</span>
                <h3>{e.degree}</h3>
                <p>{e.school}</p>
                {e.note && <p className="note">{e.note}</p>}
              </li>
            ))}
          </ol>
        </Section>

        <section id="contact" className="contact">
          <div className="wrap reveal">
            <p className="eyebrow light">
              <span>07</span> Contact
            </p>
            <h2>
              Have a role, a project or an idea? <em>Let's talk.</em>
            </h2>
            <a className="contact-mail" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <div className="contact-row">
              <a href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
              <a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
              <span>{profile.location}</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap">
          <span>© {new Date().getFullYear()} Kunal Mittal</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}
