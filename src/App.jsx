import React, { useState } from 'react';
import {
  ArrowDown, ArrowRight, ArrowUpRight, BriefcaseBusiness, Check,
  Code2, Database, Download, Github, GraduationCap, Linkedin, Mail,
  MapPin, Menu, Monitor, Phone, X, Terminal, Layers3
} from 'lucide-react';
import profilePhoto from './assets/profile-photo.jpg';

const skills = [
  { title: 'Programming', icon: Code2, items: ['Core Java', 'OOP', 'Collections', 'Exception Handling', 'JavaScript'] },
  { title: 'Backend & J2EE', icon: Terminal, items: ['Spring Framework', 'Spring Boot', 'J2EE', 'JDBC', 'Servlets', 'JSP', 'DAO', 'DTO'] },
  { title: 'Frontend', icon: Monitor, items: ['HTML5', 'CSS3', 'JavaScript', 'React JS'] },
  { title: 'Database & Tools', icon: Database, items: ['MySQL', 'Maven', 'Git', 'GitHub', 'Eclipse IDE', 'VS Code', 'Jupyter Notebook', 'Ubuntu'] },
];

const projects = [
  {
    number: '01', category: 'J2EE · FULL STACK', title: 'Student Course Management System',
    description: 'A web application for managing students, courses, and course-related information, with a structured backend and responsive interface.',
    features: ['Student and course management', 'CRUD operations with MySQL', 'Servlets, JDBC and DAO/DTO architecture'],
    stack: ['Java', 'J2EE', 'JDBC', 'Servlets', 'JSP', 'React', 'MySQL'], icon: GraduationCap,
  },
  {
    number: '02', category: 'J2EE · WEB APPLICATION', title: 'Restaurant Management System',
    description: 'A restaurant operations application covering menu items, customers, cart, orders, and reservations.',
    features: ['Registration and login', 'Menu and cart functionality', 'Order processing and database operations'],
    stack: ['Java', 'J2EE', 'JDBC', 'Servlets', 'JSP', 'MySQL'], icon: Layers3,
  },
  {
    number: '03', category: 'REACT · FRONTEND', title: 'Real-Time Search Engine',
    description: 'A responsive search interface that filters and displays results dynamically as a user enters a query.',
    features: ['Dynamic search and filtering', 'Reusable React components', 'Responsive desktop and mobile layout'],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'React JS'], icon: Code2,
  },
];

const navItems = [['About', '#about'], ['Skills', '#skills'], ['Experience', '#experience'], ['Projects', '#projects']];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [enquiry, setEnquiry] = useState({ name: '', company: '', companyEmail: '', subject: '', message: '' });
  const email = 'sangureddy262@gmail.com';

  const handleEnquiryChange = (event) => {
    const { name, value } = event.target;
    setEnquiry((current) => ({ ...current, [name]: value }));
  };

  const sendEnquiry = (event) => {
    event.preventDefault();
    const subject = enquiry.subject || `Opportunity enquiry from ${enquiry.company}`;
    const body = [
      `Recruiter name: ${enquiry.name}`,
      `Company: ${enquiry.company}`,
      `Company email: ${enquiry.companyEmail}`,
      `Role / subject: ${enquiry.subject || 'Not specified'}`,
      '',
      'Message:',
      enquiry.message,
    ].join('\n');
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Sangamesh home"><span className="brand-mark">S<span>.</span></span><span className="brand-name">SANGAMESH<span className="brand-dot">/</span>DEV</span></a>
        <nav className={`nav-links ${menuOpen ? 'nav-open' : ''}`}>
          {navItems.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Let’s talk <ArrowUpRight size={15} /></a>
        </nav>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> AVAILABLE FOR ENTRY-LEVEL OPPORTUNITIES</div>
            <h1>Building useful<br /><span className="gradient-text">things with code.</span></h1>
            <p className="hero-intro">Hey, I’m <strong>Sangamesh Venkanna Naganur</strong> — a Java Full Stack Developer focused on building reliable web applications and clean user experiences.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
              <a className="button button-ghost" href="/resume.pdf" target="_blank" rel="noreferrer"><Download size={16} /> View resume</a>
            </div>
            <div className="hero-meta"><span><MapPin size={15} /> Bengaluru, India</span><span className="meta-divider" /><span>Computer Science & Engineering · 2026</span></div>
          </div>
          <div className="hero-visual">
            <div className="orbit orbit-a" /><div className="orbit orbit-b" />
            <div className="photo-frame"><img src={profilePhoto} alt="Portrait of Sangamesh Venkanna Naganur" /></div>
            <div className="photo-tag tag-top"><span className="tag-icon"><Code2 size={16} /></span><span><b>Java</b><small>Full Stack</small></span></div>
            <div className="photo-tag tag-bottom"><span className="tag-icon tag-icon-green"><Database size={16} /></span><span><b>Building</b><small>Web applications</small></span></div>
            <div className="visual-index">01 <span>— PROFILE</span></div>
          </div>
          <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
        </section>

        <section className="about section-wrap section-block" id="about">
          <div className="section-kicker">01 / ABOUT ME</div>
          <div className="about-grid">
            <h2>Curious by nature.<br /><span className="muted-heading">Developer by choice.</span></h2>
            <div className="about-text"><p>I’m a Computer Science and Engineering graduate from Sri Dharmasthala Manjunatheshwar Institute of Technology, Ujire. I enjoy turning ideas into practical applications, learning how systems work, and writing code that is easy to understand and maintain.</p><p>During my Java Full Stack Development internship at Dhee Coding Lab, Bengaluru, I gained hands-on experience with Java web technologies, database connectivity, and responsive interfaces.</p><div className="about-stats"><div><strong>03</strong><span>Featured projects</span></div><div><strong>2026</strong><span>Graduation year</span></div><div><strong>Java</strong><span>Core focus</span></div></div></div>
          </div>
        </section>

        <section className="skills section-wrap section-block" id="skills">
          <div className="section-heading"><div><div className="section-kicker">02 / TOOLKIT</div><h2>Skills & technologies</h2></div><p>The tools I use to bring<br />ideas to life.</p></div>
          <div className="skill-grid">{skills.map(({ title, icon: Icon, items }, i) => <article className="skill-card" key={title}><div className="skill-card-top"><span className="skill-icon"><Icon size={19} /></span><span className="skill-number">0{i + 1}</span></div><h3>{title}</h3><div className="chip-list">{items.map(item => <span className="chip" key={item}>{item}</span>)}</div></article>)}</div>
          <div className="soft-skills"><span>ALSO BRINGING</span><p>Teamwork <i>·</i> Problem Solving <i>·</i> Communication <i>·</i> Time Management <i>·</i> Continuous Learning</p></div>
        </section>

        <section className="experience section-wrap section-block" id="experience">
          <div className="section-kicker">03 / EXPERIENCE</div><h2>Learning by doing.</h2>
          <article className="experience-card"><div className="experience-date">2026 — PRESENT</div><div className="experience-main"><div className="experience-title"><div><h3>Java Full Stack Development Intern</h3><p>Dhee Coding Lab <span>·</span> Bengaluru</p></div><span className="work-icon"><BriefcaseBusiness size={20} /></span></div><p className="experience-summary">Working across Java backend development, database operations, and responsive web interfaces.</p><ul className="check-list"><li><Check size={15} /> Developed Java web applications using Servlets, JSP, JDBC, and MySQL.</li><li><Check size={15} /> Implemented CRUD functionality and database connectivity using JDBC.</li><li><Check size={15} /> Applied DAO and DTO patterns for modular, maintainable applications.</li><li><Check size={15} /> Built responsive interfaces with HTML, CSS, and JavaScript.</li><li><Check size={15} /> Worked on request handling, session management, and database operations.</li></ul></div></article>
          <div className="education-row"><div className="education-icon"><GraduationCap size={21} /></div><div><span className="small-label">EDUCATION</span><h3>Bachelor of Engineering — Computer Science and Engineering</h3><p>SDM Institute of Technology (SDMIT), Ujire</p></div><span className="education-years">2022 — 2026</span></div>
          <div className="cert-row"><span className="cert-mark">✳</span><div><span className="small-label">CERTIFICATION</span><p>Java Full Stack Development</p></div></div>
        </section>

        <section className="projects section-wrap section-block" id="projects">
          <div className="section-heading"><div><div className="section-kicker">04 / SELECTED WORK</div><h2>Projects with purpose.</h2></div><p>A few things I’ve built<br />and learned from.</p></div>
          <div className="project-list">{projects.map(({ number, category, title, description, features, stack, icon: Icon }) => <article className="project-card" key={number}><div className="project-topline"><span className="project-number">{number}</span><span className="project-category">{category}</span><span className="project-icon"><Icon size={21} /></span></div><div className="project-content"><h3>{title}</h3><p className="project-description">{description}</p><ul className="project-features">{features.map(feature => <li key={feature}>{feature}</li>)}</ul><div className="project-stack">{stack.map(tag => <span key={tag}>{tag}</span>)}</div></div></article>)}</div>
        </section>

        <section className="contact section-wrap section-block" id="contact">
          <div className="contact-panel"><div className="section-kicker">05 / GET IN TOUCH</div><div className="contact-content"><div><h2>Have a project<br />in <span className="gradient-text">mind?</span></h2><p>I’m interested in entry-level software development opportunities and connecting with people who love building great products.</p><a className="button button-primary" href={`mailto:${email}`}>Send me an email <ArrowUpRight size={17} /></a><div className="contact-details"><a href={`mailto:${email}`}><Mail size={17} /><span>{email}</span><ArrowUpRight size={15} /></a><a href="tel:+919449923280"><Phone size={17} /><span>+91 94499 23280</span><ArrowUpRight size={15} /></a><a href="https://www.linkedin.com/in/sangamesh-venkanna-naganur-2b2856262" target="_blank" rel="noreferrer"><Linkedin size={17} /><span>LinkedIn profile</span><ArrowUpRight size={15} /></a><a href="https://github.com/Sangamesh081" target="_blank" rel="noreferrer"><Github size={17} /><span>GitHub profile</span><ArrowUpRight size={15} /></a><button className="copy-email" onClick={copyEmail}>{copied ? <Check size={15} /> : <Mail size={15} />}{copied ? 'Email copied' : 'Copy email address'}</button></div></div><form className="enquiry-form" onSubmit={sendEnquiry}><div className="form-heading"><span className="small-label">FOR COMPANIES & RECRUITERS</span><h3>Send an enquiry</h3><p>Share your details and I’ll be happy to connect.</p></div><label>Recruiter name<input name="name" value={enquiry.name} onChange={handleEnquiryChange} placeholder="Your full name" required /></label><label>Company name<input name="company" value={enquiry.company} onChange={handleEnquiryChange} placeholder="Company / organisation" required /></label><label>Company email<input type="email" name="companyEmail" value={enquiry.companyEmail} onChange={handleEnquiryChange} placeholder="you@company.com" required /></label><label>Job role / subject<input name="subject" value={enquiry.subject} onChange={handleEnquiryChange} placeholder="e.g. Java Developer opportunity" /></label><label>Message<textarea name="message" value={enquiry.message} onChange={handleEnquiryChange} placeholder="Tell me about the opportunity..." rows="4" required /></label><button className="button button-primary enquiry-submit" type="submit">Send enquiry by email <ArrowUpRight size={17} /></button><p className="form-note">This opens your email app with the details filled in. No information is stored on this website.</p></form></div></div>
        </section>
      </main>

      <footer className="footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">S<span>.</span></span><span className="brand-name">SANGAMESH<span className="brand-dot">/</span>DEV</span></a><span>Designed & built with React.</span><a href="#home" className="back-top">BACK TO TOP <ArrowUpRight size={14} /></a></footer>
    </div>
  );
}

export default App;
