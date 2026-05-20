import { Link } from "wouter";

export default function Home() {
  return (
    <>
      <section aria-labelledby="hero-heading">
        <div className="hero">
          <p className="hero-eyebrow" aria-hidden="true">Frontend Engineer &amp; IoT Developer</p>
          <h1 id="hero-heading">Building accessible, meaningful digital experiences</h1>
          <p className="hero-sub">
            I design and engineer web interfaces that are fast, inclusive, and built to last —
            from semantic HTML to connected IoT systems.
          </p>
          <Link href="/projects" className="hero-cta">
            View My Projects <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section id="about" className="about-section" aria-labelledby="about-heading">
        <h2 id="about-heading">About Me</h2>
        <div className="about-grid">
          <article className="about-bio" aria-label="Personal biography">
            <p>
              I am a frontend engineer with a passion for building interfaces that work for everyone.
              My focus spans web accessibility (WCAG 2.1 AA), performance optimization, and IoT
              integration — bridging physical and digital systems through thoughtful engineering.
            </p>
            <p>
              Currently pursuing opportunities through the Thiranex internship program, I bring
              hands-on experience in semantic HTML, CSS architecture, and JavaScript-driven
              interactive systems.
            </p>
            <p>
              Outside of code, I explore embedded systems, contribute to open-source accessibility
              tooling, and mentor junior developers navigating their first projects.
            </p>
          </article>

          <aside className="skills-aside" aria-labelledby="skills-heading">
            <h3 id="skills-heading">Core Skills</h3>
            <ul className="skills-list" aria-label="Technical skill tags">
              {[
                "HTML5 / Semantic Web", "CSS3 / SCSS", "JavaScript (ES2022+)",
                "WCAG 2.1 AA", "ARIA & Keyboard Navigation", "Lighthouse Auditing",
                "IoT Systems", "Node.js", "REST APIs",
                "Git / GitHub", "Responsive Design", "Performance Optimization",
              ].map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
}
