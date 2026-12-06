
import { useState } from "react";
import "./App.css";

const projects = [
  {
    name: "Algostar",
    description:
      "A coding platform for practicing programming problems, managing submissions and tracking problem-solving progress.",
    stack: ["Django", "React", "PostgreSQL", "Docker"],
    link: "https://github.com/patangeamit/algostar",
  },
  {
    name: "Container-engine",
    description:
      "A container orchestration engine, designed for managing and deploying containerized applications.",
    stack: ["Python", "Django", "React", "WebRTC", "CUDA"],
    link: "https://github.com/patangeamit/container-engine",
  },
  {
    name: "LLMGraph",
    description:
      "LLM knowledge graph using React Flow, enabling users to expand concepts dynamically by submitting queries and generating connected nodes and edges.",
    stack: ["Django", "React", "Proxmox", "Linux"],
    link: "https://github.com/patangeamit/llmgraph",
  },
];

const technologies = [
  "Kubernetes", "Docker", "AWS", "Linux",
  "Python", "Java", "Go", "Django",
  "PostgreSQL", "Terraform", "GitOps", "Networking",
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="navbar">
        <div className="container nav-inner">
          <a href="#" className="brand" onClick={closeMenu}>
            amitpatange<span>.</span>
          </a>

          <button
            className="menu-toggle"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "Close" : "Menu"}
          </button>

          <nav className={menuOpen ? "nav-links open" : "nav-links"}>
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#projects" onClick={closeMenu}>Projects</a>
            <a href="#experience" onClick={closeMenu}>Experience</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
          </nav>
        </div>
      </header>

      <main className="container">
        <section className="hero">
          <div className="availability">
            <span className="status-dot" />
            Open to opportunities
          </div>

          <h1>
            Hi, I'm Amit.
            <br />
            I build software and infrastructure.
          </h1>

          <p className="hero-description">
            Software engineer interested in backend systems,
            cloud infrastructure, distributed systems and
            developer tooling.
          </p>

          <div className="hero-links">
            <a href="https://github.com/patangeamit" target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
            <a href="https://www.linkedin.com/in/amit-patange-710b04165/" target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
            <a href="mailto:therealamitk@gmail.com">
              Email ↗
            </a>
            <a href="https://leetcode.com/u/amitpatange/" target="_blank" rel="noreferrer">
              LeetCode ↗
            </a>
          </div>
        </section>


        <section className="section" id="about">
          <div className="section-heading">
            <span>01</span>
            <h2>About</h2>
          </div>

          <div className="section-content">
            <p>
              I'm a software engineer focused on building reliable
              applications and understanding the infrastructure
              behind them.
            </p>
            <p>
              My interests span backend engineering, Linux,
              containerization, Kubernetes, networking and
              distributed systems. I enjoy understanding how
              things work beneath the abstractions.
            </p>
          </div>
        </section>

        <section className="section" id="technologies">
          <div className="section-heading">
            <span>02</span>
            <h2>Technologies</h2>
          </div>

          <div className="tech-list">
            {technologies.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
        </section>

        <section className="section" id="projects">
          <div className="section-heading">
            <span>03</span>
            <h2>Selected projects</h2>
          </div>

          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.name}>
                <div className="project-top">
                  <span className="project-label">PROJECT</span>
                  <a href={project.link} target="_blank" rel="noreferrer">
                    View source ↗
                  </a>
                </div>

                <h3>{project.name}</h3>
                <p>{project.description}</p>

                <div className="tags">
                  {project.stack.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="experience">
          <div className="section-heading">
            <span>04</span>
            <h2>Experience</h2>
          </div>

          <div className="section-content">
            <div className="experience-item">
              <div>
                <h3>Software Engineer</h3>
                <p className="muted">TCS</p>
              </div>
              <span className="muted">Present</span>
            </div>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="section-heading">
            <span>05</span>
            <h2>Get in touch</h2>
          </div>

          <div className="section-content">
            <p>
              Have an interesting opportunity or want to discuss
              technology? Feel free to reach out.
            </p>
            <a className="contact-link" href="mailto:therealamitk@gmail.com">
              therealamitk@gmail.com ↗
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>© {new Date().getFullYear()} Amit Patange</span>
          <a href="#">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}

export default App;
