import { useState, useEffect } from 'react';
import '../css/Navbar.css';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

const Navbar = ({ scrollToSection, sectionRefs }) => {
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setIsMenuOpen(false);
      }
    };

    const handleScroll = () => {
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const { id } = NAV_ITEMS[i];
        const el = sectionRefs[id]?.current;
        if (el && window.scrollY >= el.offsetTop - 140) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [sectionRefs]);

  const handleNavClick = (id) => {
    scrollToSection(sectionRefs[id]);
    setActiveSection(id);
    setIsMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="container nav-inner">
        <a
          href="#home"
          className="nav-brand"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
        >
          <span className="live-dot" aria-hidden="true" />
          <span>JAYASURYA // PORTFOLIO</span>
        </a>

        <button
          type="button"
          className={`mobile-menu-btn ${isMenuOpen ? 'active' : ''}`}
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label="Toggle Menu"
          aria-expanded={isMenuOpen}
        >
          <span />
          <span />
          <span />
        </button>

        <ul className={`navbar-links ${isMenuOpen ? 'active' : ''}`}>
          {NAV_ITEMS.map(({ id, label }) => (
            <li key={id} className={activeSection === id ? 'active' : ''}>
              <a
                href={`#${id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(id);
                }}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
