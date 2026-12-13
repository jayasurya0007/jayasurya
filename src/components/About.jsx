import '../css/About.css';

const About = () => {
  return (
    <div className="light-band scanlines">
      <div className="container">
        <div className="band-head-light">
          <h2 className="band-title">About Me</h2>
          <span className="band-note">01 / BIO</span>
        </div>

        <div className="about-text">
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
      </div>
    </div>
  );
};

export default About;
