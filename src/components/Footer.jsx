import '../css/Footer.css';

const FOOTER_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

const Footer = ({ scrollToSection, sectionRefs }) => {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (e, id) => {
    if (scrollToSection && sectionRefs?.[id]) {
      e.preventDefault();
      scrollToSection(sectionRefs[id]);
    }
  };

  return (
    <footer className="footer">
      <div className="wrap">
        <div className="foot-top">
          <div>
            <div className="foot-brand">Jayasurya R</div>
            <div>Full Stack Developer</div>
          </div>

          <ul className="foot-nav">
            {FOOTER_LINKS.map(({ id, label }) => (
              <li key={id}>
                <a href={`#${id}`} onClick={(e) => handleLinkClick(e, id)}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="foot-bottom">
          <span>&copy; {currentYear} Jayasurya R. All Rights Reserved.</span>
          <button
            type="button"
            className="foot-top-btn"
            onClick={() => scrollToSection?.(sectionRefs?.home)}
          >
            cd ~ ↑
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
