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
      <div className="container">
        <div className="foot-row">
          <div>
            <div className="foot-name">Jayasurya R</div>
            <div>Full Stack Developer</div>
          </div>

          <ul className="foot-links">
            {FOOTER_LINKS.map(({ id, label }) => (
              <li key={id}>
                <a href={`#${id}`} onClick={(e) => handleLinkClick(e, id)}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>&copy; {currentYear} jayasuryar.xyz All Rights Reserved.</div>
      </div>
    </footer>
  );
};

export default Footer;
