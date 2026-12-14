import { Outlet } from 'react-router-dom';
import Header from '../Components/Header';

const MainLayout = () => {
    const scrollTo = (id) => {
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <div className="app">
            <div className="bg-ambient" aria-hidden="true">
                <div className="ambient-orb orb-1"></div>
                <div className="ambient-orb orb-2"></div>
                <div className="bg-grid-overlay"></div>
            </div>

            <Header />

            <main>
                <Outlet />
            </main>

            <footer className="site-footer">
                <div className="footer-inner">
                    <div className="footer-brand">
                        <a
                            href="#home"
                            className="footer-logo-link"
                            onClick={(e) => {
                                e.preventDefault();
                                scrollTo('home');
                            }}
                        >
                            Balakrishnan<span>.dev</span>
                        </a>
                        <p className="footer-tagline">
                            Building clean web interfaces, FastAPI backends &amp; smart automation.
                        </p>
                    </div>

                    <div className="footer-links">
                        {['home', 'services', 'projects', 'about', 'experience', 'contact'].map((sec) => (
                            <a
                                key={sec}
                                href={`#${sec}`}
                                onClick={(e) => {
                                    e.preventDefault();
                                    scrollTo(sec);
                                }}
                            >
                                {sec.charAt(0).toUpperCase() + sec.slice(1)}
                            </a>
                        ))}
                    </div>

                    <div className="footer-socials">
                        <a
                            href="https://www.github.com/bala-labs"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="GitHub"
                            title="GitHub"
                        >
                            <i className="fa-brands fa-github" aria-hidden="true"></i>
                        </a>
                        <a
                            href="https://www.linkedin.com/in/balakrishnan-subburaj-247a3b23b/"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="LinkedIn"
                            title="LinkedIn"
                        >
                            <i className="fa-brands fa-linkedin-in" aria-hidden="true"></i>
                        </a>
                        <a
                            href="https://www.fiverr.com/baladevworks?public_mode=true"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="Fiverr"
                            title="Fiverr"
                        >
                            <i className="fa-solid fa-briefcase" aria-hidden="true"></i>
                        </a>
                        <a
                            href="mailto:balakrishnan.connect@gmail.com"
                            aria-label="Email"
                            title="Email"
                        >
                            <i className="fa-solid fa-envelope" aria-hidden="true"></i>
                        </a>
                    </div>
                </div>

                <div className="footer-bottom">
                    <span>&copy; {new Date().getFullYear()} Balakrishnan. All Rights Reserved.</span>
                    <span className="footer-location">
                        <i className="fa-solid fa-location-dot" aria-hidden="true"></i> Madurai, India
                    </span>
                </div>
            </footer>
        </div>
    );
};

export default MainLayout;
