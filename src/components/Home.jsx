import DitherCanvas from './DitherCanvas';
import '../css/Home.css';

const Home = () => {
  return (
    <header className="container home-header">
      <div className="masthead">
        <div className="wordmark">JAYASURYA</div>
        <div className="masthead-meta">
          <h2>FULL STACK CRAFTER | CODE ALCHEMIST</h2>
          <p>
            React &amp; Node.js Systems → Solidity Smart Contracts → Real-Time Cloud Architecture.
          </p>
        </div>
      </div>

      <div className="hero-grid">
        <div>
          <div className="eyebrow">
            <span>FIG. 01</span> HELLO, I&apos;M JAYASURYA
          </div>
          <h1 className="hero-headline">
            DESIGNING
            <br />
            EXPERIENCES
            <br />
            <span className="accent">NOT WEBSITES</span>
          </h1>
          <p className="hero-bio">
            Turning coffee into scalable web apps with pixel-perfect UI and rock-solid backend
            logic. I design experiences, not just websites.
          </p>
          <a
            href="https://drive.google.com/file/d/1EF4voxSZyN6dRvYbolYuy01KPkNyJ4q0/view?usp=sharing"
            className="btn-primary"
            download="Jayasuriya_CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            GRAB MY CV <span aria-hidden="true">↗</span>
          </a>
        </div>

        <DitherCanvas />
      </div>

      <div className="kpi-strip">
        <div className="kpi-cell">
          <div className="kpi-label">SHIPPED PRODUCTION BUILDS</div>
          <div className="kpi-val">04 FULL-STACK &amp; WEB3 APPS</div>
        </div>
        <div className="kpi-cell">
          <div className="kpi-label">CORE EXECUTION STACK</div>
          <div className="kpi-val">REACT • NODE.JS • SOLIDITY</div>
        </div>
        <div className="kpi-cell">
          <div className="kpi-label">AVAILABILITY</div>
          <div className="kpi-val">OPEN FOR COLLABORATION</div>
        </div>
      </div>
    </header>
  );
};

export default Home;
