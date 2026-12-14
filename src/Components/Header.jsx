import { useEffect, useState, useRef, useCallback } from 'react';
import { resumePdfUrl, RESUME_FILENAME } from '../Utils/resume';

const NAV_ITEMS = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'projects', label: 'Projects' },
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact' },
];

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('home');
    const [isScrolled, setIsScrolled] = useState(false);
    const navRef = useRef(null);
    const toggleRef = useRef(null);

    const scrollToSection = useCallback((sectionId) => {
        const target = document.getElementById(sectionId);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            setActiveSection(sectionId);
        }
        setIsOpen(false);
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 24);

            const scrollPos = window.scrollY + 140;
            let current = 'home';

            for (const item of NAV_ITEMS) {
                const el = document.getElementById(item.id);
                if (el && el.offsetTop <= scrollPos) {
                    current = item.id;
                }
            }

            if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
                current = 'contact';
            }

            setActiveSection(current);
        };

        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (
                isOpen &&
                navRef.current &&
                !navRef.current.contains(e.target) &&
                toggleRef.current &&
                !toggleRef.current.contains(e.target)
            ) {
                setIsOpen(false);
            }
        };

        const handleEscape = (e) => {
            if (e.key === 'Escape') {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleEscape);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleEscape);
        };
    }, [isOpen]);

    return (
        <header className={`site-header ${isScrolled ? 'scrolled' : ''}`}>
            <div className="header-inner">
                <a
                    href="#home"
                    className="brand-logo-link"
                    aria-label="Balakrishnan - Back to top"
                    onClick={(e) => {
                        e.preventDefault();
                        scrollToSection('home');
                    }}
                >
                    <img
                        src="/assets/logo.png"
                        alt="Balakrishnan"
                        className="brand-logo-img"
                    />
                </a>

                <nav className="desktop-nav" aria-label="Primary navigation">
                    {NAV_ITEMS.map((item) => (
                        <a
                            key={item.id}
                            href={`#${item.id}`}
                            onClick={(e) => {
                                e.preventDefault();
                                scrollToSection(item.id);
                            }}
                            className={`nav-link-item ${activeSection === item.id ? 'active' : ''}`}
                        >
                            {item.label}
                        </a>
                    ))}
                </nav>

                <div className="header-actions">
                    <a
                        href={resumePdfUrl}
                        download={RESUME_FILENAME}
                        className="header-resume-btn"
                        aria-label="Download Resume PDF"
                    >
                        <i className="fa-solid fa-file-arrow-down" aria-hidden="true"></i>
                        <span>Resume</span>
                    </a>

                    <button
                        ref={toggleRef}
                        type="button"
                        className={`toggle-menu ${isOpen ? 'open' : ''}`}
                        onClick={() => setIsOpen((prev) => !prev)}
                        aria-label="Toggle navigation menu"
                        aria-expanded={isOpen}
                    >
                        <i className={`fa-solid ${isOpen ? 'fa-xmark' : 'fa-bars'}`} aria-hidden="true"></i>
                    </button>
                </div>
            </div>

            {isOpen && (
                <div className="mobile-nav-drawer" ref={navRef} role="navigation" aria-label="Mobile navigation">
                    {NAV_ITEMS.map((item) => (
                        <a
                            key={item.id}
                            href={`#${item.id}`}
                            onClick={(e) => {
                                e.preventDefault();
                                scrollToSection(item.id);
                            }}
                            className={`mobile-nav-link ${activeSection === item.id ? 'active' : ''}`}
                        >
                            <span>{item.label}</span>
                            <i className="fa-solid fa-chevron-right" aria-hidden="true"></i>
                        </a>
                    ))}
                    <a
                        href={resumePdfUrl}
                        download={RESUME_FILENAME}
                        className="mobile-resume-link"
                        onClick={() => setIsOpen(false)}
                    >
                        <i className="fa-solid fa-file-arrow-down" aria-hidden="true"></i>
                        <span>Download Resume (PDF)</span>
                    </a>
                </div>
            )}
        </header>
    );
};

export default Header;
