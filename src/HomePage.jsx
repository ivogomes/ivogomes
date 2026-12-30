// Editorial direction — full-screen hero + scrollable content below
import React from 'react';
import { ProjectTile } from './ProjectTile.jsx';


// "Hi," (3) + br (1) + "I'm " (4) + "Ivo." (4) = 12 total chars
const HERO_FULL = 12;

function renderHeroTyped(n) {
  const nodes = [];
  let rem = n;
  if (rem > 0) { nodes.push("Hi,".slice(0, Math.min(3, rem))); rem = Math.max(0, rem - 3); }
  if (rem > 0) { nodes.push(<br key="br" />); rem--; }
  if (rem > 0) { nodes.push("I'm ".slice(0, Math.min(4, rem))); rem = Math.max(0, rem - 4); }
  if (rem > 0) { nodes.push(<span key="ivo">{"Ivo.".slice(0, Math.min(4, rem))}</span>); }
  return nodes;
}

function HeroArt() {
  return (
    <React.Fragment>
      <img
        aria-hidden="true"
        src="assets/bg.webp"
        style={{position:"absolute", inset:0, width:"100%", height:"100%", objectFit:"cover"}}
      />
      <div aria-hidden="true" style={{position:"absolute", inset:0, background:"rgba(0,0,0,0.35)"}} />
    </React.Fragment>
  );
}

function EditorialDirection({ data, onOpenProject }) {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [typed, setTyped] = React.useState(prefersReduced ? HERO_FULL : 0);
  React.useEffect(() => {
    if (typed >= HERO_FULL) return;
    const t = setTimeout(() => setTyped(n => n + 1), 65);
    return () => clearTimeout(t);
  }, [typed]);

  React.useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach(el => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  const scrollDown = () => {
    const target = document.getElementById("bio");
    if (target) target.scrollIntoView({behavior: "smooth", block: "start"});
  };

  return (
    <React.Fragment>
      <section className="ed-hero">
        <HeroArt />

        <div className="ed-hero-top-bar">
          <span>Ivo Gomes</span>
        </div>

        <div className="ed-hero-center">
          <h1 className="ed-hero-hi">
            <span className="ed-hero-hi-ghost">Hi,<br/>I'm <span>Ivo.</span></span>
            <span className="ed-hero-hi-typed" aria-hidden="true">
              {renderHeroTyped(typed)}
              <span className="hero-cursor" aria-hidden="true" />
            </span>
          </h1>
          <p className="ed-hero-tagline">
            I'm a product design leader based in Lisbon. These days I'm Director of Product Design at{" "}
            <a href="https://dashlane.com" target="_blank" rel="noopener noreferrer">Dashlane</a>, where we're building a safer internet for millions of people — and rethinking how design gets done with AI.
          </p>
        </div>

        <div className="ed-hero-bottom-bar">
          <span>Director of Product Design · Dashlane</span>
          <button
            onClick={scrollDown}
            className="scroll-cue"
            aria-label="Scroll down"
          >
            <span>Scroll</span>
            <svg width="14" height="18" viewBox="0 0 14 18" fill="none" aria-hidden="true">
              <path d="M7 1v14M1 10l6 6 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </section>

      <main className="ed-wrap" id="bio">
        <p className="ed-bio-intro">
          I'm passionate about minimalist, functional design and building intuitive software that solves complex human and enterprise problems at scale.
        </p>

        <div className="ed-bio">
            <p>Today I lead the entire Product Design team at <a href="https://dashlane.com" target="_blank" rel="noopener noreferrer">Dashlane</a>, covering both B2C and B2B, where our mission is to build a safer internet by protecting millions of users and organizations from phishing, cyber threats, and data breaches. Beyond product strategy, I'm spearheading the AI transformation across our Product &amp; Design organization — redefining how we work, accelerating design workflows, and integrating AI into the core of our product development cycle.</p>
            <p>From founding a startup to leading design teams at scale at <a href="https://talkdesk.com" target="_blank" rel="noopener noreferrer">Talkdesk</a> and Dashlane, I've kept a deep commitment to design efficiency and operational excellence. As a design systems advocate, I've co-built and scaled multi-platform design systems from scratch, so design and engineering teams can focus on high-impact user experiences rather than baseline UI mechanics.</p>
            <p>I also represent Dashlane in the <a href="https://fidoalliance.org" target="_blank" rel="noopener noreferrer">FIDO Alliance</a>'s UX Working Group, helping shape the global future of passwordless authentication (passkeys). I occasionally mentor, lead workshops, and speak at industry events on UX, design leadership, and human-centered security. When something bugs me enough, I also build small, free <a href="/tools/">tools</a> and share them on <a href="https://github.com/ivogomes" target="_blank" rel="noopener noreferrer">GitHub</a>.</p>
        </div>

        <h2 className="ed-section-label" id="work">Work</h2>
        <ul className="ed-jobs">
          {data.work.map((job, jobIdx) => {
            const jobProjects = data.projects.filter(p => p.workId === job.id);
            return (
              <li key={job.id} className="ed-job reveal" style={{"--reveal-delay": `${jobIdx * 80}ms`}}>
                <time className="ed-job-years">{job.years}</time>
                <div>
                  <h3 className="ed-job-company" id={job.id}>{job.company}</h3>
                  <p className="ed-job-role">{job.role}</p>
                  <p className="ed-job-summary" dangerouslySetInnerHTML={{__html: job.summary}} />
                  {job.highlights.length > 0 && (
                    <ul className="ed-highlights">
                      {job.highlights.map((h, i) => (
                        <li key={i} className="ed-highlight">
                          <span>—</span>
                          <span dangerouslySetInnerHTML={{__html: h}} />
                        </li>
                      ))}
                    </ul>
                  )}
                  {jobProjects.length > 0 && (
                    <div className="pg-cards" style={{marginTop: "1.5rem"}}>
                      {jobProjects.map(project => (
                        <a
                          key={project.id}
                          href={`#/project/${project.id}`}
                          onClick={(e) => { e.preventDefault(); onOpenProject && onOpenProject(project.id); }}
                          className="project-card"
                        >
                          <ProjectTile project={project} size="md" />
                          <div className="pg-card-info">
                            <div className="pg-card-title">{project.title}</div>
                            <div className="pg-card-tag">{project.tag}</div>
                          </div>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ul>

        <nav aria-label="Connect" className="ed-links">
          <ul>
            <li className="ed-link-col">
              <a href="https://linkedin.com/in/ivogomes" target="_blank" rel="noopener noreferrer"><svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" style={{verticalAlign:"-2px",marginRight:"5px"}}><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>LinkedIn</a>
            </li>
            <li className="ed-link-col">
              <a href="https://instagram.com/ivogomes" target="_blank" rel="noopener noreferrer"><svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" style={{verticalAlign:"-2px",marginRight:"5px"}}><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>Instagram</a>
            </li>
            <li className="ed-link-col">
              <a href="https://github.com/ivogomes" target="_blank" rel="noopener noreferrer"><svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" style={{verticalAlign:"-2px",marginRight:"5px"}}><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>GitHub</a>
            </li>
            <li className="ed-link-col">
              <a href="/tools">Tools</a>
            </li>
            <li className="ed-link-col">
              <a href="/blog" target="_blank" rel="noopener noreferrer">Blog (archive)</a>
            </li>
            <li className="ed-link-col">
              <a href="/cv">Download my CV</a>
            </li>
          </ul>
        </nav>

        <footer className="ed-footer">
          <span>© Ivo Gomes, {new Date().getFullYear()}</span>
          <span>Made with ❤️, in Lisbon 🇵🇹</span>
        </footer>
      </main>
    </React.Fragment>
  );
}

export { EditorialDirection };
