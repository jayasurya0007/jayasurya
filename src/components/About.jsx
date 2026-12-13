import '../css/About.css';

const TELEMETRY_ROWS = [
  { label: 'DOMAIN', value: 'WEB2 + WEB3' },
  { label: 'FRONTEND', value: 'REACT / NEXT.JS' },
  { label: 'BACKEND', value: 'NODE / EXPRESS / SQL' },
  { label: 'ON-CHAIN', value: 'SOLIDITY / ETHERS.JS' },
];

const About = () => {
  return (
    <div className="light-section scanlines">
      <div className="container">
        <div className="section-header-light">
          <h2 className="section-title-lg">ABOUT ME</h2>
          <span className="section-code">SEC. 02 // PROFILE SPECIFICATION</span>
        </div>

        <div className="about-grid">
          <div className="about-copy">
            <p>
              A full-stack developer who builds scalable web applications using React, Node.js, and
              MongoDB. I specialize in creating efficient digital solutions with clean, maintainable
              code.
            </p>
            <p>
              Currently exploring blockchain technology, building dApps and writing smart contracts
              in Solidity.
            </p>
          </div>

          <aside className="about-spec-card">
            <h3>SYSTEM TELEMETRY</h3>
            {TELEMETRY_ROWS.map((row) => (
              <div className="spec-row" key={row.label}>
                <span>{row.label}</span>
                <strong>{row.value}</strong>
              </div>
            ))}
          </aside>
        </div>
      </div>
    </div>
  );
};

export default About;
