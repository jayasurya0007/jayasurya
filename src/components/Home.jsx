import DitherCanvas from './DitherCanvas';
import '../css/Home.css';

const Home = () => {
  return (
    <header className="container">
      <div className="masthead">
        <div className="wordmark">JAYASURYA</div>
        <div className="meta-side">
          <h2>Full Stack Crafter | Code alchemist</h2>
          <p>React · Node.js · MongoDB · Solidity</p>
        </div>
      </div>

      <div className="hero">
        <div>
          <div className="eyebrow">Hello, I&apos;m JAYASURYA</div>
          <h1 className="hero-title">
            DESIGNING
            <br />
            EXPERIENCES
            <br />
            <span>NOT WEBSITES</span>
          </h1>
          <p className="hero-bio">
            Turning coffee into scalable web apps with pixel-perfect UI and rock-solid backend
            logic. I design experiences, not just websites.
          </p>
          <a
            href="https://drive.google.com/file/d/1EF4voxSZyN6dRvYbolYuy01KPkNyJ4q0/view?usp=sharing"
            className="cv-btn"
            download="Jayasuriya_CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            Grab My CV
          </a>
        </div>

        <DitherCanvas />
      </div>
    </header>
  );
};

export default Home;
