import React, { useEffect, useState } from 'react';
import { projects } from '../Data/projects';
import { service } from '../Data/services';
import { skills } from '../Data/skills';
import { exps } from '../Data/experience';
import ContactForm from '../Components/ContactForm';
import Notification from '../Components/Notification';
import { resumePdfUrl, RESUME_FILENAME } from '../Utils/resume';

const CurrLocation = React.memo(({ src }) => (
    <iframe
        className="loc-map"
        title="Location Map - Peraiyur, Madurai"
        src={src}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
    ></iframe>
));

const Home = ({ initialSection }) => {
    const [toastMessage, setToastMessage] = useState('');

    useEffect(() => {
        const targetId = initialSection || (window.location.hash ? window.location.hash.slice(1) : '');
        if (targetId) {
            const timer = setTimeout(() => {
                const el = document.getElementById(targetId);
                if (el) {
                    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }, 80);
            return () => clearTimeout(timer);
        }
    }, [initialSection]);

    const scrollTo = (id) => {
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    const handleCopy = (text, label) => {
        if (navigator.clipboard) {
            navigator.clipboard.writeText(text);
            setToastMessage(`${label} copied to clipboard!`);
        }
    };

    return (
        <div className="single-page">
            {/* ── HERO SECTION ── */}
            <section id="home" className="hero-section">
                <div className="section-inner hero-grid">
                    <div className="hero-content">
                        <div className="hero-status-pill">
                            <span className="status-dot" aria-hidden="true"></span>
                            <span>Available for Freelance &amp; Full-Time Roles</span>
                        </div>

                        <p className="hero-eyebrow">Full-Stack Software Developer</p>

                        <h1 className="hero-title">
                            Hi, I&apos;m <span className="gradient-text">Balakrishnan</span>.
                            <br />
                            I build fast web apps &amp; smart automation.
                        </h1>

                        <p className="hero-description">
                            Specializing in React frontends, Python &amp; FastAPI backends, and automated workflows
                            that save time, eliminate manual work, and scale cleanly.
                        </p>

                        <div className="hero-cta-group">
                            <a
                                href="#projects"
                                className="btn-primary-glow"
                                onClick={(e) => {
                                    e.preventDefault();
                                    scrollTo('projects');
                                }}
                            >
                                <span>Explore Projects</span>
                                <i className="fa-solid fa-arrow-down" aria-hidden="true"></i>
                            </a>

                            <a
                                href={resumePdfUrl}
                                download={RESUME_FILENAME}
                                className="btn-secondary-glass"
                            >
                                <i className="fa-solid fa-file-arrow-down" aria-hidden="true"></i>
                                <span>Download Resume</span>
                            </a>

                            <a
                                href="#contact"
                                className="btn-ghost-link"
                                onClick={(e) => {
                                    e.preventDefault();
                                    scrollTo('contact');
                                }}
                            >
                                <span>Let&apos;s Talk</span>
                                <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
                            </a>
                        </div>

                        <div className="hero-socials">
                            <a
                                href="https://www.github.com/bala-labs"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="GitHub"
                                className="hero-social-btn"
                            >
                                <i className="fa-brands fa-github" aria-hidden="true"></i>
                                <span>GitHub</span>
                            </a>
                            <a
                                href="https://www.linkedin.com/in/balakrishnan-subburaj-247a3b23b/"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="LinkedIn"
                                className="hero-social-btn"
                            >
                                <i className="fa-brands fa-linkedin-in" aria-hidden="true"></i>
                                <span>LinkedIn</span>
                            </a>
                            <a
                                href="https://www.fiverr.com/baladevworks?public_mode=true"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="Fiverr"
                                className="hero-social-btn"
                            >
                                <i className="fa-solid fa-briefcase" aria-hidden="true"></i>
                                <span>Fiverr</span>
                            </a>
                        </div>
                    </div>

                    {/* Right Column: Animated Tech Constellation */}
                    <div className="hero-visual" aria-hidden="true">
                        <div className="orbit-stage">
                            <div className="orbit-glow"></div>
                            <div className="orbit-pulse-ring pulse-1"></div>
                            <div className="orbit-pulse-ring pulse-2"></div>

                            {/* Center Core */}
                            <div className="orbit-core">
                                <div className="orbit-core-halo"></div>
                                <div className="orbit-core-inner">
                                    <i className="fa-solid fa-code"></i>
                                    <span>Full-Stack</span>
                                </div>
                            </div>

                            {/* Inner Orbit Ring (Clockwise) */}
                            <div className="orbit-ring ring-inner">
                                {[
                                    { label: 'React', icon: 'fa-brands fa-react', angle: '0deg', accent: 'cyan' },
                                    { label: 'Python', icon: 'fa-brands fa-python', angle: '120deg', accent: 'indigo' },
                                    { label: 'FastAPI', icon: 'fa-solid fa-bolt', angle: '240deg', accent: 'emerald' },
                                ].map((node) => (
                                    <div
                                        key={node.label}
                                        className="orbit-arm"
                                        style={{ '--start-angle': node.angle }}
                                    >
                                        <div className="orbit-node-anchor">
                                            <div className="orbit-node-orient">
                                                <div className={`orbit-node-pill accent-${node.accent} counter-cw`}>
                                                    <i className={node.icon}></i>
                                                    <span>{node.label}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Outer Orbit Ring (Counter-Clockwise) */}
                            <div className="orbit-ring ring-outer">
                                {[
                                    { label: 'JavaScript', icon: 'fa-brands fa-js', angle: '45deg', accent: 'amber' },
                                    { label: 'MySQL', icon: 'fa-solid fa-database', angle: '135deg', accent: 'cyan' },
                                    { label: 'Selenium', icon: 'fa-solid fa-robot', angle: '225deg', accent: 'indigo' },
                                    { label: 'REST APIs', icon: 'fa-solid fa-server', angle: '315deg', accent: 'emerald' },
                                ].map((node) => (
                                    <div
                                        key={node.label}
                                        className="orbit-arm"
                                        style={{ '--start-angle': node.angle }}
                                    >
                                        <div className="orbit-node-anchor">
                                            <div className="orbit-node-orient">
                                                <div className={`orbit-node-pill accent-${node.accent} counter-ccw`}>
                                                    <i className={node.icon}></i>
                                                    <span>{node.label}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

            </section>

            {/* ── SERVICES SECTION ── */}
            <section id="services" className="page-section">
                <div className="section-inner">
                    <div className="section-header">
                        <p className="section-label">
                            <i className="fa-solid fa-cube" aria-hidden="true"></i> What I Offer
                        </p>
                        <h2 className="section-heading">
                            Specialized <span className="gradient-text">Services &amp; Solutions</span>
                        </h2>
                        <p className="section-sub">
                            From polished React frontends to robust Python backends — clean, end-to-end web engineering tailored to your goals.
                        </p>
                    </div>

                    <ul className="services-grid">
                        {service.map((item) => (
                            <li key={item.id} className="glass-card service-card">
                                <div className="service-card-top">
                                    <div className="service-icon">
                                        <span className={item.icon} aria-hidden="true"></span>
                                    </div>
                                    <h3>{item.name}</h3>
                                </div>
                                <p className="service-desc">{item.content}</p>
                                <ul className="service-features">
                                    {item.features.map((f, idx) => (
                                        <li key={idx}>
                                            <i className="fa-solid fa-check" aria-hidden="true"></i>
                                            <span>{f}</span>
                                        </li>
                                    ))}
                                </ul>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ── PROJECTS SECTION ── */}
            <section id="projects" className="page-section section-tinted">
                <div className="section-inner">
                    <div className="section-header">
                        <p className="section-label">
                            <i className="fa-solid fa-laptop-code" aria-hidden="true"></i> Portfolio Showcase
                        </p>
                        <h2 className="section-heading">
                            Featured <span className="gradient-text">Projects &amp; Applications</span>
                        </h2>
                        <p className="section-sub">
                            A selection of real-world applications I&apos;ve designed, built, and shipped — from developer tools to full-stack platforms.
                        </p>
                    </div>

                    <ul className="projects-showcase-grid">
                        {projects.map((project) => (
                            <li key={project.id} className="glass-card project-showcase-card">
                                <div className="project-thumb-wrap">
                                    <img className="project-thumb" alt={project.title} src={project.src} />
                                    <div className="project-thumb-overlay">
                                        <a href={project.link} target="_blank" rel="noreferrer" className="overlay-btn">
                                            <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
                                            <span>Visit Live Site</span>
                                        </a>
                                    </div>
                                </div>
                                <div className="project-body">
                                    <div className="project-title-row">
                                        <h3>{project.title}</h3>
                                        <a
                                            href={project.link}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="project-inline-link"
                                            aria-label={`Open ${project.title} live demo`}
                                        >
                                            <span>Live Demo</span>
                                            <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
                                        </a>
                                    </div>
                                    <p className="project-desc">{project.description}</p>
                                    <div className="tech-tags">
                                        {project.tech.split(',').map((t, i) => (
                                            <span key={i} className="tech-tag">{t.trim()}</span>
                                        ))}
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ── ABOUT & TECHNICAL STACK SECTION ── */}
            <section id="about" className="page-section">
                <div className="section-inner">
                    <div className="section-header">
                        <p className="section-label">
                            <i className="fa-solid fa-user" aria-hidden="true"></i> About Me
                        </p>
                        <h2 className="section-heading">
                            Crafting <span className="gradient-text">Modern &amp; Scalable</span> Web Solutions
                        </h2>
                        <p className="section-sub">
                            Passionate Full-Stack Developer dedicated to building intuitive user interfaces, efficient backends, and reliable automated workflows.
                        </p>
                    </div>

                    <div className="about-bio-grid">
                        <div className="about-bio-glass-card">
                            <h3 className="about-bio-title">
                                Hi! I&apos;m <span className="highlight-text">Balakrishnan</span>, a Developer from Madurai, India.
                            </h3>
                            <p className="about-bio-paragraph">
                                I specialize in engineering full-stack web applications using React, modern CSS, Python, and FastAPI. With a strong foundation in frontend architecture and asynchronous backend design, I love turning complex problem statements into functional, clean, and fast digital experiences.
                            </p>
                            <p className="about-bio-paragraph">
                                Whether creating interactive single-page applications, integrating third-party APIs, debugging software issues, or building automated scripts that save hours of manual effort, I prioritize maintainable code and long-term scalability.
                            </p>

                            <div className="about-quick-facts-grid">
                                <div className="quick-fact-badge">
                                    <i className="fa-solid fa-location-dot" aria-hidden="true"></i>
                                    <div className="fact-info">
                                        <span className="fact-name">Location</span>
                                        <span className="fact-val">Madurai, TN, India</span>
                                    </div>
                                </div>
                                <div className="quick-fact-badge">
                                    <i className="fa-solid fa-graduation-cap" aria-hidden="true"></i>
                                    <div className="fact-info">
                                        <span className="fact-name">Core Focus</span>
                                        <span className="fact-val">Full-Stack &amp; Python APIs</span>
                                    </div>
                                </div>
                                <div className="quick-fact-badge">
                                    <i className="fa-solid fa-laptop-code" aria-hidden="true"></i>
                                    <div className="fact-info">
                                        <span className="fact-name">Experience</span>
                                        <span className="fact-val">Freelance &amp; Industry</span>
                                    </div>
                                </div>
                                <div className="quick-fact-badge">
                                    <i className="fa-solid fa-comments" aria-hidden="true"></i>
                                    <div className="fact-info">
                                        <span className="fact-name">Collaboration</span>
                                        <span className="fact-val">Open for Opportunities</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="about-highlights-card">
                            <div className="highlight-item">
                                <div className="highlight-icon-box">
                                    <i className="fa-solid fa-code-branch" aria-hidden="true"></i>
                                </div>
                                <div className="highlight-item-text">
                                    <h4>Modern Frontend Excellence</h4>
                                    <p>React, component-driven architecture, mobile-first responsive design, and smooth user interactions.</p>
                                </div>
                            </div>

                            <div className="highlight-item">
                                <div className="highlight-icon-box">
                                    <i className="fa-solid fa-bolt" aria-hidden="true"></i>
                                </div>
                                <div className="highlight-item-text">
                                    <h4>Fast &amp; Scalable APIs</h4>
                                    <p>High-throughput FastAPI microservices, MySQL database modeling, and clean RESTful endpoints.</p>
                                </div>
                            </div>

                            <div className="highlight-item">
                                <div className="highlight-icon-box">
                                    <i className="fa-solid fa-robot" aria-hidden="true"></i>
                                </div>
                                <div className="highlight-item-text">
                                    <h4>Workflow Automation</h4>
                                    <p>Selenium automation, web scraping, and Python scripts that optimize everyday business workflows.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Technical Stack Sub-block */}
                    <div id="skills" className="skills-subsection">
                        <div className="section-header compact-header">
                            <p className="section-label">
                                <i className="fa-solid fa-layer-group" aria-hidden="true"></i> Technical Stack
                            </p>
                            <h3 className="subsection-heading">
                                Skills &amp; <span className="gradient-text">Technologies</span>
                            </h3>
                        </div>

                        <ul className="skills-grid-container">
                            {skills.map((skill) => (
                                <li className="skill-category-glass-card" key={skill.id}>
                                    <div className="skill-card-top">
                                        <div className="skill-icon-wrap">
                                            <i className={skill.icon || 'fa-solid fa-cube'} aria-hidden="true"></i>
                                        </div>
                                        <h4>{skill.title}</h4>
                                    </div>
                                    <div className="skill-pills-wrap">
                                        {skill.tools.split(',').map((tool, idx) => (
                                            <span className="skill-tool-pill" key={idx}>
                                                {tool.trim()}
                                            </span>
                                        ))}
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* ── EXPERIENCE & RESUME SECTION ── */}
            <section id="experience" className="page-section section-tinted">
                <div className="section-inner">
                    <div className="section-header">
                        <p className="section-label">
                            <i className="fa-solid fa-briefcase" aria-hidden="true"></i> Career Journey
                        </p>
                        <h2 className="section-heading">
                            Work &amp; <span className="gradient-text">Experience</span>
                        </h2>
                        <p className="section-sub">
                            My professional track record across software engineering, digital solutions, and freelance web development.
                        </p>
                    </div>

                    <ul className="experience-grid-container">
                        {exps.map((exp) => (
                            <li key={exp.id} className="experience-glass-card">
                                <div className="exp-card-header">
                                    <div className="exp-company-logo-wrap">
                                        <img className="exp-logo-img" alt={exp.title} src={exp.src} />
                                    </div>
                                    <div className="exp-header-info">
                                        <h3>{exp.title}</h3>
                                        <span className="exp-role-badge">
                                            <i className="fa-solid fa-user-gear" aria-hidden="true"></i> {exp.role}
                                        </span>
                                    </div>
                                </div>
                                <p className="exp-card-desc">{exp.description}</p>
                                {exp.badge && (
                                    <div className="exp-tag-row">
                                        <span className="exp-category-pill">{exp.badge}</span>
                                    </div>
                                )}
                            </li>
                        ))}
                    </ul>

                    {/* Resume Download Banner */}
                    <div className="resume-cta-wrapper">
                        <div className="resume-cta-card">
                            <div className="resume-cta-glow" aria-hidden="true"></div>
                            <div className="resume-cta-left">
                                <div className="resume-icon-badge">
                                    <i className="fa-solid fa-file-pdf" aria-hidden="true"></i>
                                </div>
                                <div className="resume-cta-text">
                                    <h3 className="resume-cta-title">Download My Complete Resume</h3>
                                    <p className="resume-cta-sub">
                                        Get a detailed overview of my educational background, technical expertise, and career journey in a single PDF.
                                    </p>
                                </div>
                            </div>
                            <div className="resume-cta-actions">
                                <a
                                    href={resumePdfUrl}
                                    download={RESUME_FILENAME}
                                    className="resume-download-btn"
                                >
                                    <i className="fa-solid fa-download" aria-hidden="true"></i>
                                    <span>Download PDF</span>
                                </a>
                                <a
                                    href={resumePdfUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="resume-contact-btn"
                                >
                                    <i className="fa-solid fa-eye" aria-hidden="true"></i>
                                    <span>Preview</span>
                                </a>
                                <a
                                    href="#contact"
                                    className="resume-contact-btn"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        scrollTo('contact');
                                    }}
                                >
                                    <i className="fa-solid fa-paper-plane" aria-hidden="true"></i>
                                    <span>Hire Me</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── CONTACT SECTION ── */}
            <section id="contact" className="page-section">
                <div className="section-inner">
                    <div className="section-header">
                        <p className="section-label">
                            <i className="fa-solid fa-paper-plane" aria-hidden="true"></i> Let&apos;s Connect
                        </p>
                        <h2 className="section-heading">
                            Get In <span className="gradient-text">Touch</span>
                        </h2>
                        <p className="section-sub">
                            Have a project in mind, want to discuss web development opportunities, or just want to say hi? Send a message or connect directly.
                        </p>
                    </div>

                    <div className="contact-grid-container">
                        <div className="contact-form-column">
                            <ContactForm />
                        </div>

                        <div className="contact-info-column">
                            <div className="contact-card-glass info-card unified-contact-card">
                                <div className="info-card-top-section">
                                    <h3 className="contact-card-title">
                                        <i className="fa-solid fa-address-card" aria-hidden="true"></i> Contact Information
                                    </h3>
                                    <p className="contact-card-subtitle">
                                        Reach out directly via email, phone, or connect on social channels.
                                    </p>

                                    <div className="contact-detail-items">
                                        <div className="contact-detail-item">
                                            <div className="detail-icon">
                                                <i className="fa-solid fa-envelope" aria-hidden="true"></i>
                                            </div>
                                            <div className="detail-text">
                                                <span className="detail-label">Email Address</span>
                                                <a href="mailto:balakrishnan.connect@gmail.com" className="detail-value">
                                                    balakrishnan.connect@gmail.com
                                                </a>
                                            </div>
                                            <button
                                                type="button"
                                                className="copy-action-btn"
                                                onClick={() => handleCopy('balakrishnan.connect@gmail.com', 'Email')}
                                                title="Copy Email"
                                                aria-label="Copy Email"
                                            >
                                                <i className="fa-regular fa-copy" aria-hidden="true"></i>
                                            </button>
                                        </div>

                                        <div className="contact-detail-item">
                                            <div className="detail-icon">
                                                <i className="fa-solid fa-phone" aria-hidden="true"></i>
                                            </div>
                                            <div className="detail-text">
                                                <span className="detail-label">Phone &amp; WhatsApp</span>
                                                <a href="tel:+917639324276" className="detail-value">
                                                    +91 7639324276
                                                </a>
                                            </div>
                                            <button
                                                type="button"
                                                className="copy-action-btn"
                                                onClick={() => handleCopy('+917639324276', 'Phone number')}
                                                title="Copy Phone"
                                                aria-label="Copy Phone"
                                            >
                                                <i className="fa-regular fa-copy" aria-hidden="true"></i>
                                            </button>
                                        </div>

                                        <div className="contact-detail-item">
                                            <div className="detail-icon">
                                                <i className="fa-solid fa-location-dot" aria-hidden="true"></i>
                                            </div>
                                            <div className="detail-text">
                                                <span className="detail-label">Location</span>
                                                <p className="detail-value">
                                                    Peraiyur, Madurai, Tamil Nadu - 625703
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="social-channels-block">
                                        <div className="social-pills-list">
                                            <a
                                                href="https://www.github.com/bala-labs"
                                                target="_blank"
                                                rel="noreferrer"
                                                className="social-badge-pill"
                                                title="GitHub"
                                            >
                                                <i className="fa-brands fa-github" aria-hidden="true"></i>
                                                <span>GitHub</span>
                                            </a>
                                            <a
                                                href="https://www.linkedin.com/in/balakrishnan-subburaj-247a3b23b/"
                                                target="_blank"
                                                rel="noreferrer"
                                                className="social-badge-pill"
                                                title="LinkedIn"
                                            >
                                                <i className="fa-brands fa-linkedin-in" aria-hidden="true"></i>
                                                <span>LinkedIn</span>
                                            </a>
                                            <a
                                                href="https://www.fiverr.com/baladevworks?public_mode=true"
                                                target="_blank"
                                                rel="noreferrer"
                                                className="social-badge-pill"
                                                title="Fiverr"
                                            >
                                                <i className="fa-solid fa-briefcase" aria-hidden="true"></i>
                                                <span>Fiverr</span>
                                            </a>
                                            <a
                                                href="https://www.instagram.com/balakrishnandev?igsh=OTQ1dTh0N2o2Nmk1"
                                                target="_blank"
                                                rel="noreferrer"
                                                className="social-badge-pill"
                                                title="Instagram"
                                            >
                                                <i className="fa-brands fa-instagram" aria-hidden="true"></i>
                                                <span>Instagram</span>
                                            </a>
                                            <a
                                                href="https://www.facebook.com/share/16y46VXi3A/"
                                                target="_blank"
                                                rel="noreferrer"
                                                className="social-badge-pill"
                                                title="Facebook"
                                            >
                                                <i className="fa-brands fa-facebook-f" aria-hidden="true"></i>
                                                <span>Facebook</span>
                                            </a>
                                        </div>
                                    </div>
                                </div>

                                <div className="integrated-map-section">
                                    <div className="map-header">
                                        <div className="map-header-title">
                                            <i className="fa-solid fa-map-location-dot" aria-hidden="true"></i>
                                            <span>Location Map</span>
                                        </div>
                                        <a
                                            href="https://maps.google.com/?q=Peraiyur,Tamil+Nadu,625703"
                                            target="_blank"
                                            rel="noreferrer"
                                            className="open-map-btn"
                                            title="Open in Google Maps"
                                        >
                                            <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
                                            <span>Open Maps</span>
                                        </a>
                                    </div>
                                    <div className="map-frame-wrapper">
                                        <CurrLocation src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31458.89073281067!2d77.7690350139722!3d9.735427580808373!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b0728fed8011731%3A0x751252975ebdfdb3!2sPeraiyur%2C%20Tamil%20Nadu%20625703!5e0!3m2!1sen!2sin!4v1767089954916!5m2!1sen!2sin" />
                                        <div className="map-pin-overlay">
                                            <i className="fa-solid fa-map-pin" aria-hidden="true"></i>
                                            <span>Peraiyur, TN</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {toastMessage && (
                <Notification message={toastMessage} closeMessage={setToastMessage} />
            )}
        </div>
    );
};

export default Home;
