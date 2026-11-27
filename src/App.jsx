import React, { useEffect, useRef, useState } from 'react';
import { credentials, projects, skills, tools } from './content.js';

const github = 'https://github.com/Ram24102002';
const linkedin = 'https://linkedin.com/in/ramachandran24-asokan';
const instagram = 'https://www.instagram.com/ram_24_wanderer/';
const email = 'mailto:ramachandran24102002@gmail.com';
const resume = import.meta.env.BASE_URL + 'resume.pdf';
const portrait = import.meta.env.BASE_URL + 'portrait.png';
const aboutPortrait = import.meta.env.BASE_URL + 'footer-image.jpg';
const certificateUrl = file => import.meta.env.BASE_URL + 'certificates/' + file;
const projectHref = id => '#project/' + id;

function NewTabLink(props) {
  return <a {...props} target="_blank" rel="noopener" />;
}

function Navigation({ active, index }) {
  return (
    <header className="topbar">
      <a className="wordmark" href="#home">Ram<span>.</span></a>
      <nav className="main-nav" aria-label="Main navigation">
        {index < 0 ? (
          <>
            <a href="#about" aria-current={active !== '#projects' ? 'location' : undefined}><span aria-hidden="true">👤</span> About Me</a>
            <a href="#projects" aria-current={active === '#projects' ? 'location' : undefined}><span aria-hidden="true">🟨</span> Explore Projects</a>
          </>
        ) : (
          <>
            {index > 0 ? <NewTabLink href={projectHref(projects[index - 1].id)}>Previous</NewTabLink> : <a href="#projects">All projects</a>}
            {index < projects.length - 1 && <NewTabLink href={projectHref(projects[index + 1].id)}>Next</NewTabLink>}
          </>
        )}
      </nav>
      <div className="socials">
        <a className="mail-icon" href={email} aria-label="Email">✉</a>
        <NewTabLink className="linkedin-icon" href={linkedin} aria-label="LinkedIn">in</NewTabLink>
        <NewTabLink className="github-icon" href={github} aria-label="GitHub">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.09c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.68.08-.68 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.29-5.13-1.26-5.13-5.57 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.15a10.8 10.8 0 0 1 5.64 0c2.15-1.46 3.1-1.15 3.1-1.15.61 1.55.23 2.7.11 2.98a4.36 4.36 0 0 1 1.16 3.02c0 4.32-2.63 5.28-5.14 5.56.41.35.77 1.04.77 2.09v3.08c0 .3.2.65.77.54A11.25 11.25 0 0 0 12 .75Z" />
          </svg>
        </NewTabLink>
        <NewTabLink className="instagram-icon" href={instagram} aria-label="Instagram">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
          </svg>
        </NewTabLink>
        <a className="pill nav-contact" href={index < 0 ? '#contact' : email}>Get in touch</a>
      </div>
    </header>
  );
}

function Note({ children, placement }) {
  return <div className={'note ' + placement} aria-hidden="true"><span>{children}</span></div>;
}

function Portrait({ tall = false }) {
  return <img className={tall ? 'portrait portrait-tall' : 'portrait'} src={tall ? aboutPortrait : portrait}
    alt={tall ? 'Ramachandran Asokan' : ''} loading={tall ? 'lazy' : 'eager'} />;
}

function Hero() {
  return (
    <section className="hero grid-wash" id="home" aria-labelledby="hero-title">
      <div className="hero-inner">
        <Note placement="note-left">Quality Assurance ✨</Note>
        <Note placement="note-right">#SoftwareTesting</Note>
        <Note placement="note-bottom">Problem solving 🔎</Note>
        <h1 id="hero-title" aria-label="Hi, I'm Ramachandran Asokan">
          <span className="hero-first" aria-hidden="true"><Portrait /><i>Hi, I’m</i><b>Ramachandran</b></span>
          <span className="hero-last" aria-hidden="true">Asokan</span>
        </h1>
        <div className="hero-bio">
          <p>I’m a Quality Assurance Associate at Amazon. I test APIs, validate releases, and run regression cycles for last-mile delivery software across global markets.</p>
          <p>I also build full-stack projects with React and Node.js, which helps me debug issues across the frontend and backend.</p>
        </div>
        <div className="hero-stats" aria-label="Work highlights">
          <div className="medallion gold"><strong>12+</strong><span>Feature<br />releases</span></div>
          <div className="medallion rose"><strong>30+</strong><span>Regression<br />cycles</span></div>
          <div className="medallion mint"><strong>1,511</strong><span>Hours saved<br />annually</span></div>
          <NewTabLink className="medallion" href={resume}><strong aria-hidden="true">📄</strong><span>View<br />résumé</span></NewTabLink>
        </div>
      </div>
    </section>
  );
}

function Toolkit() {
  return (
    <section className="section toolkit" aria-labelledby="tools-title">
      <div className="toolkit-top">
        <div>
          <h2 id="tools-title">Tools &amp;<br /> technologies</h2>
          <p>I use these tools to test releases, investigate defects, and build web applications.</p>
        </div>
        <ul className="tool-list">
          {tools.map(([icon, name, color]) => <li className={color} key={name}><b aria-hidden="true">{icon}</b>{name}</li>)}
        </ul>
      </div>
      <div className="skill-board">
        <ul className="skill-list" aria-label="Key skills">
          {skills.map(([name, color]) => <li className={color} key={name}><span aria-hidden="true">⌕</span>{name}</li>)}
        </ul>
        <Note placement="note-skills">My key skills ✅</Note>
      </div>
    </section>
  );
}

function Journey() {
  return (
    <section className="section journey" aria-labelledby="journey-title">
      <h2 id="journey-title">My journey in<br /><em>software quality</em></h2>
      <ol className="timeline">
        <li className="mint">
          <span className="step" aria-hidden="true">01</span>
          <h3>Computer Applications</h3><p>University of Madras</p><time>Aug 2020 – May 2023</time>
        </li>
        <li className="mint">
          <span className="step" aria-hidden="true">02</span>
          <h3>Web Development Intern</h3><p>Mega Mind Computer Solutions · Chennai</p><time>Apr 2023 – May 2023</time>
        </li>
        <li className="rose">
          <span className="step" aria-hidden="true">03</span>
          <h3>Quality Assurance Associate</h3><p>Amazon · Last Mile Technologies</p><time>May 2024 – Present</time>
        </li>
      </ol>
      <details className="work-detail">
        <summary>Amazon delivery testing and Project Indigo</summary>
        <p>I led testing for Garage Delivery and Hub Locker Delivery, and helped validate rollouts in Brazil, Puerto Rico, South Africa, and Portugal. For Project Indigo, I validated APIs, ran cross-module regression tests during a platform migration, and reported critical defects ahead of rollout.</p>
      </details>
    </section>
  );
}

function Credentials() {
  const dialog = useRef(null);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (selected && !dialog.current.open) dialog.current.showModal();
  }, [selected]);

  return (
    <section className="section credentials grid-wash" aria-labelledby="credentials-title">
      <h2 id="credentials-title"><em>Certification &amp;</em><br /> learning corner</h2>
      <ul className="credential-board">
        {credentials.map(certificate => (
          <li className="certificate" key={certificate.name}>
            <button type="button" className="certificate-button" aria-haspopup="dialog" onClick={() => setSelected(certificate)}>
              <span className="pin" aria-hidden="true">📌</span>
              <img src={certificateUrl(certificate.image)} alt="" loading="lazy" />
              <span className="certificate-name">{certificate.name}</span>
              {certificate.issuer && <span className="issuer">{certificate.issuer}</span>}
            </button>
          </li>
        ))}
      </ul>
      <dialog className="certificate-dialog" ref={dialog} aria-labelledby="certificate-title" onClose={() => setSelected(null)}>
        {selected && (
          <>
            <header>
              <h3 id="certificate-title">{selected.name}</h3>
              <form method="dialog"><button className="pill" type="submit">Close</button></form>
            </header>
            <img src={certificateUrl(selected.image)} alt={selected.name + ' certificate'} />
            <NewTabLink className="text-link" href={certificateUrl(selected.document ?? selected.image)}>
              {selected.document ? 'Open original PDF' : 'Open full-size image'}
            </NewTabLink>
          </>
        )}
      </dialog>
    </section>
  );
}

function ProjectPreview({ project }) {
  return (
    <div className={'preview ' + project.color} aria-hidden="true">
      <div className="mock-window">
        <div className="mock-toolbar"><i /><i /><i /></div>
        <div className="mock-content">
          <strong>{project.name}</strong>
          <div className="mock-modules">{project.flows.map(flow => <span key={flow}>{flow}</span>)}</div>
        </div>
      </div>
      <div className="mock-phone"><i /><b>{project.flows[0]}</b><span /><span /><span /></div>
    </div>
  );
}

function Projects() {
  return (
    <section className="section featured grid-wash" id="projects" aria-labelledby="projects-title">
      <h2 id="projects-title"><em>Projects</em> I’ve built</h2>
      <Note placement="note-projects">My portfolio of work ✨</Note>
      <div className="project-grid">
        {projects.map(project => (
          <article className="project-card" key={project.id}>
            <p className="project-type">{project.type}</p>
            <h3>{project.name}</h3>
            <NewTabLink className="pill project-button" href={projectHref(project.id)} aria-label={'Show project: ' + project.name}>Show project</NewTabLink>
            <ProjectPreview project={project} />
          </article>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about grid-wash" id="about" aria-labelledby="about-title">
      <div className="about-inner">
        <Portrait tall />
        <div>
          <p className="handwritten">That’s me</p>
          <h2 id="about-title">Call me <em>Ram</em></h2>
          <p>I studied computer applications at the University of Madras. I’ve volunteered with NSS and participated in karate at the national level.</p>
          <div className="contact" id="contact"><a className="pill" href={email}>Email me</a><NewTabLink className="text-link" href={linkedin}>LinkedIn</NewTabLink><NewTabLink className="text-link" href={github}>GitHub</NewTabLink><NewTabLink className="text-link" href={instagram}>Instagram</NewTabLink></div>
        </div>
      </div>
      <a className="scroll-up" href="#home">Scroll<br />up</a>
    </section>
  );
}

function CaseStudy({ project, index }) {
  return (
    <main className="case-study grid-wash" id="main" tabIndex={-1}>
      <a className="text-link" href="#projects">All projects</a>
      <header className="case-heading">
        <p className="project-type">{project.type}</p><h1>{project.name}</h1><p>{project.summary}</p>
      </header>
      <figure className={'case-visual ' + project.color}>
        <ProjectPreview project={project} />
        <figcaption>Illustration of the project’s main workflows</figcaption>
      </figure>
      <section className="case-section">
        <h2>My contribution</h2><p>{project.contribution}</p>
      </section>
      <section className="case-section">
        <h2>Project workflows</h2>
        <ul className="flow-list">{project.flows.map(flow => <li key={flow}>{flow}</li>)}</ul>
      </section>
      <section className="case-section">
        <h2>Technology stack</h2><p>{project.stack.join(' · ')}</p>
      </section>
      <div className="case-footer"><a className="pill" href="#projects">Back to projects</a>{index < projects.length - 1 && <NewTabLink className="text-link" href={projectHref(projects[index + 1].id)}>Next project</NewTabLink>}</div>
    </main>
  );
}

export default function App() {
  const [route, setRoute] = useState(window.location.hash);
  const index = projects.findIndex(project => projectHref(project.id) === route);
  const project = projects[index];

  useEffect(() => {
    const update = () => setRoute(window.location.hash);
    window.addEventListener('hashchange', update);
    return () => window.removeEventListener('hashchange', update);
  }, []);

  useEffect(() => {
    document.title = project ? project.name + ' | Ramachandran Asokan' : 'Ramachandran Asokan — QA Portfolio';
    if (project) {
      document.getElementById('main')?.focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else if (route) {
      document.getElementById(route.slice(1))?.scrollIntoView();
    }
  }, [route, project]);

  return (
    <>
      <a className="skip" href="#main" onClick={event => { event.preventDefault(); document.getElementById('main').focus(); }}>Skip to content</a>
      <Navigation active={route} index={index} />
      {project ? <CaseStudy project={project} index={index} /> : (
        <main id="main" tabIndex={-1}><Hero /><Toolkit /><Journey /><Credentials /><Projects /><About /></main>
      )}
    </>
  );
}

