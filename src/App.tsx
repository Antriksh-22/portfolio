import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BrainCircuit,
  CheckCircle2,
  Code2,
  Compass,
  ExternalLink,
  FileDown,
  Layers3,
  Mail,
  MapPin,
  Menu,
  ShieldCheck,
  X
} from "lucide-react";
import { categories, projects } from "./data/projects";
import { architectureStages, researchItems, researchTrail } from "./data/research";
import { education, experience, profile, roles, skills } from "./data/portfolio";
import type { ProjectCategory } from "./types/portfolio";

const navItems = [
  ["Research", "#research"],
  ["Projects", "#projects"],
  ["Experience", "#experience"],
  ["Skills", "#skills"],
  ["Contact", "#contact"]
] as const;

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.55 }
};

export function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]["id"]>("all");
  const [formState, setFormState] = useState<"idle" | "loading" | "success" | "error" | "fallback">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const filteredProjects = useMemo(() => {
    if (activeCategory === "all") return projects.filter((project) => project.featured);
    return projects.filter((project) => project.categories.includes(activeCategory as ProjectCategory));
  }, [activeCategory]);

  async function handleContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const nextErrors: Record<string, string> = {};

    ["name", "email", "subject", "message"].forEach((field) => {
      if (!String(data.get(field) ?? "").trim()) nextErrors[field] = "Required";
    });

    const email = String(data.get("email") ?? "");
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = "Use a valid email";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    if (String(data.get("company") ?? "").trim()) return;

    const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined;
    if (!endpoint) {
      setFormState("fallback");
      return;
    }

    setFormState("loading");
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data
      });
      setFormState(response.ok ? "success" : "error");
      if (response.ok) form.reset();
    } catch {
      setFormState("error");
    }
  }

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    email: profile.email,
    url: import.meta.env.VITE_CANONICAL_URL || "https://example.com/",
    sameAs: [profile.github, profile.linkedin],
    jobTitle: profile.title,
    address: { "@type": "PostalAddress", addressCountry: "India" }
  };

  return (
    <>
      <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Antriksh Dubey home">
          <span>AD</span>
        </a>
        <nav className={menuOpen ? "nav nav-open" : "nav"} aria-label="Primary navigation">
          {navItems.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
        <button className="icon-button menu-button" type="button" aria-label="Toggle menu" onClick={() => setMenuOpen((value) => !value)}>
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-map" aria-hidden="true">
            <span className="route route-a" />
            <span className="route route-b" />
            <span className="sun" />
          </div>
          <motion.div className="hero-content" {...fadeUp}>
            <p className="eyebrow">India based AI and machine-learning portfolio</p>
            <h1 id="hero-title">{profile.name}</h1>
            <p className="hero-title">{profile.title}</p>
            <p className="hero-copy">{profile.summary}</p>
            <div className="role-reel" aria-label="Relevant roles">
              {roles.map((role) => (
                <span key={role}>{role}</span>
              ))}
            </div>
            <div className="hero-actions">
              <a className="button primary" href="#projects">
                View work <ArrowUpRight size={18} />
              </a>
              <a className="button" href={profile.resume}>
                Resume <FileDown size={18} />
              </a>
              <a className="icon-link" href={profile.github} aria-label="GitHub profile" target="_blank" rel="noreferrer">
                <Code2 size={21} />
              </a>
              <a className="icon-link" href={profile.linkedin} aria-label="LinkedIn profile" target="_blank" rel="noreferrer">
                <ExternalLink size={21} />
              </a>
            </div>
          </motion.div>
          <motion.aside className="hero-dossier" {...fadeUp}>
            <span className="stamp">Research in Progress</span>
            <h2>Responsible multimodal AI</h2>
            <p>{profile.researchPositioning}</p>
            <dl>
              <div>
                <dt>Current focus</dt>
                <dd>Memes, harm signals, OCR, context and rationale generation</dd>
              </div>
              <div>
                <dt>Public claims</dt>
                <dd>No publication or acceptance claims are made.</dd>
              </div>
            </dl>
          </motion.aside>
        </section>

        <section id="research" className="section paper-section" aria-labelledby="research-title">
          <motion.div className="section-heading" {...fadeUp}>
            <p className="eyebrow">AI for Social Impact</p>
            <h2 id="research-title">Field Dossiers</h2>
            <p>
              Responsible multimodal AI work for understanding harmful, stigmatizing, promotional or sensitive online content communicated through memes.
            </p>
          </motion.div>
          <div className="research-grid">
            {researchItems.map((item) => (
              <motion.article className="dossier-card" key={item.id} {...fadeUp}>
                <div className="card-topline">
                  <ShieldCheck size={18} />
                  <span>{item.status}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
                <p className="challenge">{item.challenge}</p>
                <ul>
                  {item.currentWork.map((work) => (
                    <li key={work}>{work}</li>
                  ))}
                </ul>
                <div className="tag-row">
                  {item.methods.map((method) => (
                    <span key={method}>{method}</span>
                  ))}
                </div>
                {item.manuscriptStatus ? <p className="note">{item.manuscriptStatus}</p> : null}
                {item.ethicalNote ? <p className="note">{item.ethicalNote}</p> : null}
              </motion.article>
            ))}
          </div>
        </section>

        <section className="section trail-section" aria-labelledby="trail-title">
          <motion.div className="section-heading" {...fadeUp}>
            <p className="eyebrow">Research Trail</p>
            <h2 id="trail-title">From collection to communication</h2>
          </motion.div>
          <div className="trail-map" aria-label="Research process map">
            {researchTrail.map((step, index) => (
              <motion.div className="trail-stop" key={step} {...fadeUp}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{step}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="section architecture-section" aria-labelledby="architecture-title">
          <motion.div className="section-heading" {...fadeUp}>
            <p className="eyebrow">Research Architecture</p>
            <h2 id="architecture-title">Simplified multimodal pipeline</h2>
          </motion.div>
          <div className="architecture-grid">
            {architectureStages.map((stage, index) => (
              <motion.article className="architecture-card" key={stage.title} {...fadeUp}>
                <span className="node">{index + 1}</span>
                <h3>{stage.title}</h3>
                <p>{stage.text}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="projects" className="section" aria-labelledby="projects-title">
          <motion.div className="section-heading split" {...fadeUp}>
            <div>
              <p className="eyebrow">Bounty Board</p>
              <h2 id="projects-title">Featured Projects</h2>
              <p>Original public repositories selected after checking repository metadata, README content and fork status.</p>
            </div>
            <div className="filters" aria-label="Project filters">
              {categories.map((category) => (
                <button
                  type="button"
                  key={category.id}
                  className={activeCategory === category.id ? "active" : ""}
                  onClick={() => setActiveCategory(category.id)}
                >
                  {category.label}
                </button>
              ))}
            </div>
          </motion.div>
          <div className="project-grid">
            {filteredProjects.map((project) => (
              <motion.article className="project-card" key={project.id} {...fadeUp}>
                <div className="card-topline">
                  <Layers3 size={18} />
                  <span>{project.status}</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.shortDescription}</p>
                <div className="project-detail">
                  <strong>Problem</strong>
                  <span>{project.problem}</span>
                </div>
                <div className="project-detail">
                  <strong>Approach</strong>
                  <span>{project.approach}</span>
                </div>
                {project.disclaimer ? <p className="note">{project.disclaimer}</p> : null}
                <div className="tag-row">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
                <div className="card-actions">
                  <a href={project.githubUrl} target="_blank" rel="noreferrer">
                    GitHub <Code2 size={17} />
                  </a>
                  {project.liveUrl ? (
                    <a href={project.liveUrl} target="_blank" rel="noreferrer">
                      Live <ArrowUpRight size={17} />
                    </a>
                  ) : null}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="experience" className="section paper-section" aria-labelledby="experience-title">
          <motion.div className="section-heading" {...fadeUp}>
            <p className="eyebrow">Ledger</p>
            <h2 id="experience-title">Experience and Education</h2>
          </motion.div>
          <div className="timeline">
            {experience.map((item) => (
              <motion.article className="timeline-item" key={item.organization} {...fadeUp}>
                <span className="date">{item.dates}</span>
                <h3>{item.role}</h3>
                <p>{item.organization} - {item.location}</p>
                <ul>
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </motion.article>
            ))}
            <motion.article className="timeline-item education" {...fadeUp}>
              <span className="date">{education.dates}</span>
              <h3>{education.degree}</h3>
              <p>{education.school} - {education.location}</p>
            </motion.article>
          </div>
        </section>

        <section id="skills" className="section skills-section" aria-labelledby="skills-title">
          <motion.div className="section-heading" {...fadeUp}>
            <p className="eyebrow">Toolkit</p>
            <h2 id="skills-title">Technical Skills</h2>
          </motion.div>
          <div className="skill-cloud">
            {skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </section>

        <section id="contact" className="section contact-section" aria-labelledby="contact-title">
          <motion.div className="contact-panel" {...fadeUp}>
            <div>
              <p className="eyebrow">Send a Telegraph</p>
              <h2 id="contact-title">Contact</h2>
              <div className="contact-list">
                <a href={`mailto:${profile.email}`}><Mail size={18} /> {profile.email}</a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer"><ExternalLink size={18} /> LinkedIn</a>
                <a href={profile.github} target="_blank" rel="noreferrer"><Code2 size={18} /> GitHub</a>
                <span><MapPin size={18} /> {profile.location}</span>
              </div>
            </div>
            <form className="contact-form" onSubmit={handleContact} noValidate>
              <label>
                Name
                <input name="name" aria-invalid={Boolean(errors.name)} />
                {errors.name ? <span role="alert">{errors.name}</span> : null}
              </label>
              <label>
                Email
                <input name="email" type="email" aria-invalid={Boolean(errors.email)} />
                {errors.email ? <span role="alert">{errors.email}</span> : null}
              </label>
              <label>
                Subject
                <input name="subject" aria-invalid={Boolean(errors.subject)} />
                {errors.subject ? <span role="alert">{errors.subject}</span> : null}
              </label>
              <label className="honeypot">
                Company
                <input name="company" tabIndex={-1} autoComplete="off" />
              </label>
              <label>
                Message
                <textarea name="message" rows={5} aria-invalid={Boolean(errors.message)} />
                {errors.message ? <span role="alert">{errors.message}</span> : null}
              </label>
              <button className="button primary" type="submit" disabled={formState === "loading"}>
                {formState === "loading" ? "Sending..." : "Send message"} <Mail size={18} />
              </button>
              {formState === "fallback" ? (
                <p className="form-status">No form endpoint is configured. Please email Antriksh directly at <a href={`mailto:${profile.email}`}>{profile.email}</a>.</p>
              ) : null}
              {formState === "success" ? <p className="form-status success"><CheckCircle2 size={18} /> Message sent.</p> : null}
              {formState === "error" ? <p className="form-status error">The form could not send. Please use the email link.</p> : null}
            </form>
          </motion.div>
        </section>
      </main>

      <footer className="site-footer">
        <Compass size={18} />
        <span>Original Western-inspired portfolio interface. No official Red Dead Redemption, Rockstar Games, or fan assets are used.</span>
        <BrainCircuit size={18} />
      </footer>
    </>
  );
}
