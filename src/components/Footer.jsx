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
        <div className="footer-top">
          <div>
            <div className="footer-brand">JAYASURYA R</div>
            <div className="footer-subtitle">FULL STACK DEVELOPER</div>
          </div>

          <div>
            <div className="footer-links-label">QUICK LINKS</div>
            <ul className="footer-links">
              {FOOTER_LINKS.map(({ id, label }) => (
                <li key={id}>
                  <a href={`#${id}`} onClick={(e) => handleLinkClick(e, id)}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; {currentYear} jayasuryar.xyz All Rights Reserved.</span>
          <span>SYS.BUILD // {currentYear}</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
