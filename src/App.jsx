import { useEffect } from "react";
import { siteContent } from "./content/siteContent";

function SectionIntro({ label, title, body }) {
  return (
    <div className="section-intro reveal">
      <p className="section-label">{label}</p>
      <h2>{title}</h2>
      {body ? <p className="section-copy">{body}</p> : null}
    </div>
  );
}

function App() {
  const {
    profile,
    navigation,
    stats,
    highlightCards,
    about,
    featuredProjects,
    experience,
    designProcess,
    skillGroups,
    achievements,
    leadership,
    education,
    footerNote
  } = siteContent;

  useEffect(() => {
    const sections = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16 }
    );

    sections.forEach((section) => observer.observe(section));

    const handlePointerMove = (event) => {
      document.documentElement.style.setProperty("--pointer-x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--pointer-y", `${event.clientY}px`);
    };

    window.addEventListener("pointermove", handlePointerMove);

    return () => {
      observer.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);

  return (
    <div className="site-shell">
      <div className="noise-layer" />
      <div className="pointer-glow" />
      <div className="mesh mesh-one" />
      <div className="mesh mesh-two" />
      <div className="star-field" aria-hidden="true">
        {Array.from({ length: 22 }).map((_, index) => (
          <span
            key={index}
            className="star"
            style={{
              "--size": `${2 + (index % 3) * 2}px`,
              "--left": `${3 + index * 4.2}%`,
              "--top": `${6 + (index % 8) * 11}%`,
              "--duration": `${4 + (index % 5)}s`,
              "--delay": `${(index % 6) * -0.8}s`
            }}
          />
        ))}
      </div>

      <header className="topbar">
        <a href="#home" className="brand">
          <span className="brand-mark">SR</span>
          <span>
            <strong>{profile.name}</strong>
            <small>{profile.title}</small>
          </span>
        </a>

        <nav className="nav">
          {navigation.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <main id="home">
        <section className="hero">
          <div className="hero-copy reveal is-visible">
            <p className="section-label">Portfolio 2026</p>
            <h1>
              I build web experiences that balance clean design, strong logic,
              and real user impact.
            </h1>
            <p className="hero-text">{profile.summary}</p>
            <p className="hero-subtext">{profile.pitch}</p>

            <div className="hero-actions">
              <a href="#projects" className="button primary">
                Explore Projects
              </a>
              <a href={profile.resumeFile} className="button secondary" download>
                Download Resume
              </a>
            </div>

            <div className="hero-meta">
              <span>{profile.location}</span>
              <span>{profile.availability}</span>
            </div>
          </div>

          <div className="hero-stage reveal is-visible">
            <div className="scene-3d" aria-hidden="true">
              <div className="scene-ring ring-one" />
              <div className="scene-ring ring-two" />
              <div className="scene-orb orb-one" />
              <div className="scene-orb orb-two" />
              <div className="scene-platform">
                <div className="platform-grid" />
              </div>
              <div className="scene-cube">
                <span className="cube-face face-front">UI</span>
                <span className="cube-face face-back">UX</span>
                <span className="cube-face face-right">WEB</span>
                <span className="cube-face face-left">APP</span>
                <span className="cube-face face-top">DEV</span>
                <span className="cube-face face-bottom">DESIGN</span>
              </div>
            </div>

            <div className="hero-panel primary-panel">
              <p className="panel-kicker">Design + Engineering</p>
              <h2>Frontend systems with a product-first visual eye.</h2>
              <p>
                React builds, motion-rich UI, strong responsiveness, and a
                recruiter-ready narrative.
              </p>
            </div>

            <div className="hero-panel mini-panel panel-one">
              <span>Frontend</span>
              <strong>React, JS, CSS</strong>
            </div>

            <div className="hero-panel mini-panel panel-two">
              <span>Realtime</span>
              <strong>WebRTC, Socket.io</strong>
            </div>

            <div className="hero-panel mini-panel panel-three">
              <span>Design</span>
              <strong>Figma to Interface</strong>
            </div>
          </div>
        </section>

        <section className="stats-strip reveal">
          {stats.map((item) => (
            <article key={item.label} className="stat-card">
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </article>
          ))}
        </section>

        <section id="about" className="content-section">
          <SectionIntro
            label="About"
            title="Building software with a focus on functionality, scalability, and user experience."
            body="This portfolio showcases my work in software development, where I build responsive and practical web applications with attention to performance, usability, and clean design."
          />

          <div className="three-grid">
            {about.map((item) => (
              <article key={item.title} className="info-card reveal">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section dual-grid">
          <div className="feature-panel reveal">
            <SectionIntro
              label="Value"
              title="Why this profile stands out"
              body="I combine software engineering, real-time application development, and design implementation to build versatile and impactful digital products."
            />

            <div className="feature-list">
              {highlightCards.map((item) => (
                <article key={item.title} className="feature-item">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>

          <aside className="education-card reveal">
            <p className="section-label">Education</p>
            <h3>{education.degree}</h3>
            <p>{education.school}</p>
            <div className="education-meta">
              <span>{education.period}</span>
              <span>{education.meta}</span>
            </div>
          </aside>
        </section>

        <section id="projects" className="content-section">
          <SectionIntro
            label="Projects"
            title="Work that shows product thinking, engineering ability, and modern interface execution."
          />

          <div className="project-grid">
            {featuredProjects.map((project) => (
              <article key={project.name} className="project-card reveal lift-card">
                <div className="project-top">
                  <p className="section-label">{project.type}</p>
                  <span className="project-period">{project.period}</span>
                </div>
                <h3>{project.name}</h3>
                <p>{project.summary}</p>

                <div className="tag-row">
                  {project.stack.map((item) => (
                    <span key={item} className="tag">
                      {item}
                    </span>
                  ))}
                </div>

                <ul className="project-points">
                  {project.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="content-section">
          <SectionIntro
            label="Experience"
            title="Internship experience grounded in shipping responsive products."
          />

          <div className="timeline">
            {experience.map((item) => (
              <article key={item.role} className="timeline-card reveal">
                <div className="timeline-head">
                  <div>
                    <p className="section-label">{item.company}</p>
                    <h3>{item.role}</h3>
                  </div>
                  <div className="timeline-meta">
                    <span>{item.period}</span>
                    <span>{item.location}</span>
                  </div>
                </div>

                <ul className="project-points">
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section">
          <SectionIntro
            label="Process"
            title="My design-to-development workflow"
          />

          <div className="process-grid">
            {designProcess.map((item) => (
              <article key={item.step} className="process-card reveal">
                <span className="process-step">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="content-section">
          <SectionIntro
            label="Skills"
            title="Technical toolkit"
            body="Organized for fast scanning so recruiters can quickly see both development breadth and product-focused tools."
          />

          <div className="skills-grid">
            {skillGroups.map((group) => (
              <article key={group.title} className="skill-card reveal">
                <h3>{group.title}</h3>
                <div className="tag-row">
                  {group.items.map((item) => (
                    <span key={item} className="tag">
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section dual-grid lower-grid">
          <div className="stacked-group">
            <SectionIntro
              label="Achievements"
              title="Proof of initiative and consistency"
            />

            <div className="stacked-cards">
              {achievements.map((item) => (
                <article key={item.title} className="info-card reveal">
                  <p className="section-label">{item.meta}</p>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="stacked-group">
            <SectionIntro
              label="Leadership"
              title="Responsibilities beyond code"
            />

            <div className="stacked-cards">
              {leadership.map((item) => (
                <article key={item.title} className="info-card reveal">
                  <p className="section-label">{item.period}</p>
                  <h3>{item.title}</h3>
                  <strong>{item.org}</strong>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section reveal">
          <div>
            <p className="section-label">Contact</p>
            <h2>Lets build products that are both useful and beautifully executed.</h2>
            <p className="section-copy">
              This portfolio is designed to be easy to present, easy to deploy,
              and simple to customize as you keep growing.
            </p>
          </div>

          <div className="contact-links">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href={`tel:${profile.phone.replace(/\s+/g, "")}`}>{profile.phone}</a>
            <span>{profile.location}</span>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={profile.resumeFile} download>
              Download Resume
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>
          {profile.name} - {footerNote}
        </p>
      </footer>
    </div>
  );
}

export default App;
