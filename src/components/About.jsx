import '../css/About.css';

const About = () => {
  return (
    <div className="sec">
      <div className="wrap">
        <div className="sec-head">
          <h2 className="sec-title glitch-text" data-glitch="About Me">
            About Me
          </h2>
          <span className="sec-cmd">$ cat ./about.txt</span>
        </div>

        <div className="about-box">
          <p>
            A full-stack developer who builds scalable web applications using React, Node.js, and
            MongoDB. I specialize in creating efficient digital solutions with clean, maintainable
            code.
          </p>
          <p>
            &gt; Currently exploring blockchain technology, building dApps and writing smart
            contracts in Solidity.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
