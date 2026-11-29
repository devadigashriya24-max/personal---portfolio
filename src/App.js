import { useEffect, useState } from "react";
import "./App.css";

const projects = [
  {
    number: "01",
    category: "FEATURED · AI / SATELLITE INTELLIGENCE",
    title: "ThermalGuard AI",
    description:
      "An AI-powered platform for detecting and classifying industrial fires and persistent thermal sources using satellite data.",
    technologies: ["React", "Python", "Flask", "NASA FIRMS", "OpenStreetMap", "Leaflet"],
    github: "https://github.com/devadigashriya24-max/Thermalguard-ai",
    demo: "https://thermalguard-ai-indol.vercel.app/",
    type: "thermal",
    featured: true,
  },
  {
    number: "02",
    category: "AI · WEATHER INTELLIGENCE",
    title: "MONSOON-X / NEXUS AI",
    description:
      "A rainfall intelligence concept bringing weather data analysis, forecasting experiments and risk insights into one interface.",
    technologies: ["React", "TypeScript", "Python", "Flask"],
    github: "https://github.com/devadigashriya24-max/monsoon-nexus-ai",
    demo: "https://monsoon-x.vercel.app/",
    type: "nexus",
  },
  {
    number: "03",
    category: "AI · COMMUNICATION INTELLIGENCE",
    title: "CONVEXA",
    description:
      "An AI-powered communication workspace designed to turn unstructured conversations into actionable tasks, decisions, follow-ups and risk insights.",
    technologies: ["React", "Python", "Flask", "NLP"],
    github: "https://github.com/devadigashriya24-max/CONVEXA",
    demo: "https://convexa-snowy.vercel.app/",
    type: "convexa",
  },
  {
    number: "04",
    category: "AI · CITY INTELLIGENCE",
    title: "CITYGUARD AI",
    description: "",
    technologies: [],
    github: "https://github.com/devadigashriya24-max/CityGuardAI",
    type: "cityguard",
  },
  {
    number: "05",
    category: "INTERACTIVE WEB EXPERIENCE",
    title: "One Piece Webpage",
    description:
      "An anime-inspired web experience with themed sections, navigation and an interactive game.",
    technologies: ["React", "JavaScript", "CSS"],
    github: "https://github.com/devadigashriya24-max/one-piece-webpage",
    demo: "https://one-piece-webpage-2dcodw7x3-devadigashriya24-max.vercel.app/",
    type: "anime",
    small: true,
  },
  {
    number: "06",
    category: "INTERACTIVE FRONTEND EXPERIMENT",
    title: "Rock Paper Scissors",
    description:
      "A playful browser game exploring interactive choices, game logic and dynamic score updates.",
    technologies: ["React", "JavaScript", "CSS"],
    github: "https://github.com/devadigashriya24-max/rock-paper-scissors",
    demo: "https://rock-paper-scissors-dwk0r2c4k-devadigashriya24-max.vercel.app/",
    type: "game",
    small: true,
  },
];

const skillGroups = [
  { title: "Frontend", items: ["HTML", "CSS", "JavaScript", "React"] },
  { title: "Programming", items: ["Python", "Java"] },
  { title: "Databases", items: ["SQL", "MongoDB"] },
  { title: "Tools", items: ["Git", "GitHub", "VS Code"] },
];

function ProjectPreview({ type }) {
  const previewLabels = {
    thermal: "SATELLITE / THERMAL MONITORING",
    nexus: "MONSOON-X / WEATHER INTELLIGENCE",
    convexa: "CONVEXA / WORKSPACE",
    cityguard: "CITYGUARD AI / PROJECT PREVIEW",
    anime: "GRAND LINE / ADVENTURE",
    game: "MINI GAMES / PLAY",
  };
  return (
    <div className={`preview-screen ${type}-screen`} aria-label={`${type} visual preview`}>
      <div className="preview-browser">
        <span /><span /><span />
        <p>{previewLabels[type]}</p>
      </div>
      {type === "thermal" && (
        <div className="thermal-content">
          <span className="preview-overline">EARTH OBSERVATION / FIRE DETECTION</span>
          <h3>See the heat.<br /><em>Protect what matters.</em></h3>
          <div className="thermal-map">
            <span className="thermal-hotspot hotspot-one" />
            <span className="thermal-hotspot hotspot-two" />
            <span className="thermal-hotspot hotspot-three" />
            <span className="thermal-grid-label">SATELLITE SIGNAL · 14.52° N</span>
          </div>
          <div className="thermal-bottom"><span>NASA FIRMS DATA</span><span>THERMAL MONITORING ↗</span></div>
        </div>
      )}
      {type === "nexus" && (
        <div className="nexus-content">
          <span className="preview-overline">MONSOON-X / FORECASTING</span>
          <div className="nexus-heading"><div><p>WEATHER INTELLIGENCE</p><h3>Rainfall, <em>reimagined.</em></h3></div><span className="nexus-cloud">☁</span></div>
          <div className="nexus-metrics"><div><span>PLATFORM</span><strong>AI</strong><small>Data intelligence</small></div><div><span>ANALYSIS</span><strong>Rainfall</strong><small>Weather patterns</small></div></div>
          <div className="nexus-bottom"><span>DATA ANALYSIS</span><span>FORECASTING ↗</span></div>
        </div>
      )}
      {type === "convexa" && (
        <div className="convexa-content">
          <span className="preview-overline">COMMUNICATION INTELLIGENCE</span>
          <div className="convexa-heading"><div><p>YOUR WORKSPACE</p><h3>Clarity in <em>every conversation.</em></h3></div><span className="convexa-mark">C.</span></div>
          <div className="convexa-stats"><div><span>01 / TASKS</span><strong>Action</strong><small>Things to do</small></div><div><span>02 / DECISIONS</span><strong>Clarity</strong><small>What was agreed</small></div><div><span>03 / FOLLOW-UPS</span><strong>Progress</strong><small>What comes next</small></div></div>
          <div className="convexa-bottom"><span>COMMUNICATION → ACTION</span><span>INSIGHTS ↗</span></div>
        </div>
      )}
      {type === "cityguard" && (
        <div className="cityguard-content">
          <span className="preview-overline">URBAN SYSTEMS / CITYGUARD AI</span>
          <div className="cityguard-map"><span /><span /><span /><span /><i>◉</i></div>
          <h3>CityGuard <em>AI.</em></h3>
          <p>PROJECT VISUAL PREVIEW</p>
        </div>
      )}
      {type === "anime" && (
        <div className="anime-content"><span className="preview-overline">A WORLD OF ADVENTURE</span><div className="anime-title">ONE<br />PIECE<span>.</span></div><div className="anime-bottom"><span>EXPLORE THE WORLD</span><span className="preview-round-arrow">↗</span></div></div>
      )}
      {type === "game" && (
        <div className="game-content"><span className="preview-overline">THE CLASSIC GAME</span><h4>Rock. Paper.<br /><em>Scissors.</em></h4><div className="game-choices"><span>✊</span><span>✋</span><span>✌</span></div><div className="game-score"><span>YOU <b>03</b></span><span>VS</span><span>CPU <b>02</b></span></div></div>
      )}
      <span className="preview-index">{type === "thermal" ? "01" : type === "nexus" ? "02" : type === "convexa" ? "03" : type === "cityguard" ? "04" : type === "anime" ? "05" : "06"} / VISUAL PREVIEW</span>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [paws, setPaws] = useState([]);

  useEffect(() => {
    const nodes = document.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      nodes.forEach((node) => node.classList.add("is-visible"));
      return undefined;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const makePaw = (event) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    const paw = {
      id,
      x: Math.max(8, Math.min(event.clientX, window.innerWidth - 35)),
      y: Math.max(8, Math.min(event.clientY, window.innerHeight - 35)),
      rotate: Math.round(Math.random() * 36 - 18),
    };
    setPaws((current) => [...current.slice(-7), paw]);
  };

  const removePaw = (id) => setPaws((current) => current.filter((paw) => paw.id !== id));

  return (
    <div className="portfolio editorial-portfolio" onClick={makePaw}>
      <div className="paw-layer" aria-hidden="true">
        {paws.map((paw) => (
          <span key={paw.id} className="click-paw" style={{ left: paw.x, top: paw.y, "--paw-rotate": `${paw.rotate}deg` }} onAnimationEnd={() => removePaw(paw.id)}>🐾</span>
        ))}
      </div>
      <nav className="navbar">
        <a href="#home" className="brand"><span className="brand-mark">S.</span><span>SHRIYA DEVADIGA</span></a>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} onClick={(event) => { event.stopPropagation(); setMenuOpen((open) => !open); }}>
          <span /><span /><span />
        </button>
        <div className={`nav-links${menuOpen ? " nav-links-open" : ""}`} onClick={() => setMenuOpen(false)}>
          <a href="#about">About</a><a href="#projects">Selected work</a><a href="#skills">Skills</a><a href="#services">Services</a><a href="#contact" className="nav-contact">Let's talk <span>↗</span></a>
        </div>
      </nav>

      <main>
        <section id="home" className="hero editorial-hero">
          <div className="hero-copy" data-reveal>
            <div className="availability"><span className="availability-dot" />PORTFOLIO · 2026</div>
            <p className="hello">A LITTLE CURIOSITY GOES A LONG WAY.</p>
            <h1>Shriya<br /><span>Devadiga.</span></h1>
            <div className="hero-role"><span className="role-line" />Frontend Developer <span className="role-divider">|</span> AI &amp; ML Engineering Student</div>
            <p className="hero-description">I build responsive websites and explore intelligent technology through practical, creative projects.</p>
            <div className="hero-buttons"><a href="#projects" className="primary-btn">Explore My Work <span>↗</span></a><a href="#contact" className="text-btn">Contact Me <span>↓</span></a></div>
            <div className="hero-bottom-note"><span>INDIA</span><span className="note-divider">✳</span><span>ALWAYS IN PROGRESS</span></div>
          </div>
          <div className="hero-visual" data-reveal>
            <div className="visual-topline"><span>THE PERSON BEHIND THE WORK</span><span>PORTFOLIO / 2026</span></div>
            <div className="portrait-stage"><div className="portrait-shape" /><div className="portrait-outline" /><div className="portrait-frame"><img src="/shriya.jpg.jpeg" alt="Shriya Devadiga smiling outdoors" className="profile-photo" /></div>
              <div className="floating-note note-top"><span className="note-star">✳</span><span>Ideas in progress</span></div><div className="floating-note note-bottom"><span className="note-mini-dot" /><span>Curious by nature</span></div><span className="decorative-star star-one">✳</span><span className="decorative-star star-two">✳</span><span className="portrait-number">S / 01</span>
            </div>
            <div className="visual-caption"><span>CREATIVE THINKING</span><span>TECHNICAL CURIOSITY.</span></div>
          </div>
          <a href="#projects" className="scroll-cue"><span className="scroll-line" />SCROLL TO EXPLORE</a>
        </section>

        <section id="projects" className="projects-section section-wrap editorial-projects featured-projects">
          <div className="projects-heading" data-reveal><div><p className="section-label">01 — THE PORTFOLIO</p><h2>Selected<br /><span>works.</span></h2></div><p className="projects-side-note">Ideas explored through code, curiosity and a little creative courage. Start with the project closest to my heart.</p></div>
          {projects.filter((project) => project.featured).map((project) => (
            <article className="featured-card project-card" key={project.number} data-reveal>
              <div className="featured-visual"><ProjectPreview type={project.type} /><span className="preview-disclaimer">CONCEPTUAL VISUAL PREVIEW · NOT A PRODUCT SCREENSHOT</span></div>
              <div className="featured-info"><p className="featured-kicker">✳ FLAGSHIP PROJECT / {project.number}</p><h3>{project.title}</h3><p className="featured-description">{project.description}</p><div className="project-tags">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
                <div className="project-actions"><a href={project.github} target="_blank" rel="noopener noreferrer" className="project-view project-primary-action">View on GitHub <span>↗</span></a><a href={project.demo} target="_blank" rel="noopener noreferrer" className="project-view project-secondary-action">Frontend Demo <span>↗</span></a></div>
                <p className="demo-note">Frontend preview deployment. Backend services are not connected in this demo.</p>
              </div>
            </article>
          ))}
          <div className="project-grid-heading" data-reveal><span>THE REST OF THE COLLECTION</span><span>02 — 06 / PROJECTS</span></div>
          <div className="project-container">
            {projects.filter((project) => !project.featured).map((project) => (
              <article className={`project-card project-${project.type}${project.small ? " project-small" : ""}`} key={project.number} data-reveal>
                <div className="project-preview-link"><ProjectPreview type={project.type} /><span className="preview-disclaimer">CONCEPTUAL VISUAL PREVIEW</span></div>
                <div className="project-info"><div className="project-heading-line"><span className="project-number">{project.number}</span><span className="project-type">{project.category}</span></div><h3>{project.title}</h3>
                  {project.description ? <p className="project-description">{project.description}</p> : <p className="project-description cityguard-pending">Project details are being reviewed. Explore the repository for its current documentation and source.</p>}
                  {project.technologies.length > 0 && <div className="project-tags">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>}
                  <div className="project-actions"><a href={project.github} target="_blank" rel="noopener noreferrer" className="project-view">GitHub <span>↗</span></a>{project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer" className="project-view project-github">Frontend Demo <span>↗</span></a>}</div>
                  {project.demo && <p className="demo-note">Frontend preview only · Backend services are not connected.</p>}
                </div>
              </article>
            ))}
          </div>
          <p className="projects-footnote">SIX PROJECTS. MANY LESSONS. MORE TO COME. <span>✳</span></p>
        </section>

        <section id="about" className="about section-wrap editorial-about">
          <div className="section-heading" data-reveal><p className="section-label">02 — THE INTRODUCTION</p><h2>Learning to make<br /><span>ideas tangible.</span></h2></div>
          <div className="about-content" data-reveal><div className="about-mark">“</div><div className="about-copy"><p className="about-lead">I'm Shriya — an engineering student with a curious mind, a creative streak, and a growing interest in intelligent technology.</p><p>As an AI and Machine Learning student, I enjoy learning by building: exploring frontend development, experimenting with practical ideas and shaping interfaces that feel thoughtful and easy to use. Every project is another opportunity to ask better questions and grow.</p><div className="about-signature"><span className="signature-line" /><span>One idea at a time.</span><span className="signature-star">✳</span></div></div></div>
          <div className="about-strip" data-reveal><div><span className="strip-number">01</span><span>Stay curious</span></div><div><span className="strip-number">02</span><span>Learn by building</span></div><div><span className="strip-number">03</span><span>Keep improving</span></div></div>
        </section>

        <section id="skills" className="skills-section section-wrap editorial-skills">
          <div className="skills-intro" data-reveal><p className="section-label">03 — THE TOOLKIT</p><h2>Tools for<br /><span>what's next.</span></h2><p>Technologies I'm learning and using as I continue developing my skills through practice and projects.</p></div>
          <div className="skills-panel" data-reveal><div className="skills-panel-heading"><span>TECHNOLOGIES &amp; TOOLS</span><span>04 GROUPS</span></div><div className="skills-category-grid">{skillGroups.map((group) => <div className="skill-category" key={group.title}><h3>{group.title}</h3><div>{group.items.map((skill) => <span key={skill}>{skill}</span>)}</div></div>)}</div><p className="skills-footnote"><span>✳</span> Learning through practice, one project at a time.</p></div>
        </section>

        <section id="services" className="services-section section-wrap">
          <div className="services-heading" data-reveal><p className="section-label">04 — HOW I CAN HELP</p><h2>Thoughtful websites,<br /><span>made with care.</span></h2><p>Frontend-focused services for people and small businesses bringing an idea online.</p></div>
          <div className="services-list" data-reveal>
            {["Responsive business websites", "Personal portfolio websites", "Landing pages", "Website redesigns", "Frontend UI development"].map((service, index) => <div className="service-item" key={service}><span>{String(index + 1).padStart(2, "0")}</span><strong>{service}</strong><span>↗</span></div>)}
          </div>
        </section>

        <section id="contact" className="contact-section editorial-contact"><div className="contact-inner" data-reveal><p className="section-label">05 — THE NEXT CHAPTER</p><p className="contact-eyebrow">GOOD THINGS START WITH A HELLO.</p><h2>Have a website idea?<br /><span>Let's build it.</span></h2><p className="contact-description">Have a project in mind, want to collaborate, or simply want to say hello? I'd love to hear from you.</p><a href="mailto:devadigashriya24@gmail.com" className="contact-btn">Contact Me <span>↗</span></a><span className="contact-decoration">✳</span></div></section>
      </main>
      <footer className="footer editorial-footer"><a href="#home" className="footer-brand">S<span>.</span></a><p>Thoughtfully made by Shriya Devadiga.</p><a href="#home" className="back-to-top">BACK TO TOP ↑</a><p className="footer-copyright">© 2026</p></footer>
    </div>
  );
}

export default App;
