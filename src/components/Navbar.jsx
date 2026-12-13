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

const Navbar = ({ scrollToSection, sectionRefs, onOpenShell }) => {
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [hexAddr, setHexAddr] = useState('0x0000');

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 920) {
        setIsMenuOpen(false);
      }
    };

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setScrollPct(ratio * 100);
      setHexAddr(`0x${Math.round(ratio * 65535).toString(16).toUpperCase().padStart(4, '0')}`);

      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const { id } = NAV_ITEMS[i];
        const el = sectionRefs[id]?.current;
        if (el && scrollTop >= el.offsetTop - 130) {
          setActiveSection(id);
          break;
        }
      }
    };

    handleScroll();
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
    <nav className="topbar">
      <div className="scroll-laser" style={{ width: `${scrollPct}%` }} aria-hidden="true" />
      <div className="wrap topbar-inner">
        <div className="topbar-left">
          <span className="prompt-brand">
            root@<span>jayasurya</span>:~#
          </span>
          <span className="hex-addr" title="Scroll memory offset">
            MEM:{hexAddr}
          </span>
        </div>

        <div className="topbar-right">
          <ul className={`nav-list ${isMenuOpen ? 'active' : ''}`}>
            {NAV_ITEMS.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className={activeSection === id ? 'active' : ''}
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

          <button
            type="button"
            className="shell-trigger-btn"
            onClick={onOpenShell}
            title="Open interactive terminal (Ctrl+K or `)"
          >
            &gt;_ SHELL
          </button>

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
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
