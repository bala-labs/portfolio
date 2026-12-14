import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollTop = () => {
    const { pathname } = useLocation();
    const [isScroll, setIsScroll] = useState(false);

    useEffect(() => {
        if (pathname === '/') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }, [pathname]);

    useEffect(() => {
        const handleScroll = () => {
            setIsScroll(window.scrollY > 320);
        };

        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <button
            type="button"
            title="Back to top"
            aria-label="Scroll back to top"
            onClick={scrollToTop}
            className={`scroll-top ${isScroll ? 'show' : ''}`}
        >
            <i className="fa-solid fa-arrow-up" aria-hidden="true"></i>
        </button>
    );
};

export default ScrollTop;
