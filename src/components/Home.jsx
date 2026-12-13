import { useEffect, useRef, useState } from 'react';
import CyberMonitor from './CyberMonitor';
import { useTypewriter } from '../hooks/useTypewriter';
import { useScramble } from '../hooks/useScramble';
import '../css/Home.css';

const ROLES = [
  'Full Stack Crafter | Code alchemist',
  'React & Node.js Systems Architect',
  'Solidity & Web3 dApp Builder',
];

const Home = ({ onOpenShell, onExploreProjects, externalGlitchPulse = 0 }) => {
  const [glitchPulse, setGlitchPulse] = useState(0);
  const [isBursting, setIsBursting] = useState(false);
  const burstTimerRef = useRef(null);

  const typedRole = useTypewriter(ROLES, 52, 26, 1700);
  const { displayText: exploreLabel, trigger: triggerExploreScramble } =
    useScramble('Explore Builds ↓');

  useEffect(() => {
    if (externalGlitchPulse > 0) {
      setGlitchPulse((n) => n + 1);
      setIsBursting(true);
      if (burstTimerRef.current) {
        window.clearTimeout(burstTimerRef.current);
      }
      burstTimerRef.current = window.setTimeout(() => setIsBursting(false), 380);
    }
  }, [externalGlitchPulse]);

  useEffect(() => {
    return () => {
      if (burstTimerRef.current) {
        window.clearTimeout(burstTimerRef.current);
      }
    };
  }, []);

  const triggerGlitch = () => {
    setGlitchPulse((n) => n + 1);
    setIsBursting(false);
    window.requestAnimationFrame(() => {
      setIsBursting(true);
      if (burstTimerRef.current) {
        window.clearTimeout(burstTimerRef.current);
      }
      burstTimerRef.current = window.setTimeout(() => {
        setIsBursting(false);
      }, 380);
    });
  };

  return (
    <header className="hero">
      <div className="wrap">
        <div className="cmd-line">
          <strong>$</strong> whoami &amp;&amp; ./init_portfolio.sh{' '}
          <span className="cmd-ok">[OK]</span>
        </div>

        <div className="hero-grid">
          <div data-reveal="">
            <h1
              className={`hero-title glitch-text ${isBursting ? 'glitch-trigger' : ''}`}
              data-glitch="HELLO, I'M JAYASURYA"
            >
              HELLO, I&apos;M
              <span className="sub-line">JAYASURYA</span>
            </h1>

            <div className="hero-role" aria-label="Developer roles">
              <span>&gt; {typedRole}</span>
              <span className="type-cursor" aria-hidden="true">
                _
              </span>
            </div>

            <p className="hero-bio">
              Turning coffee into scalable web apps with pixel-perfect UI and rock-solid backend
              logic. I design experiences, not just websites.
            </p>

            <div className="hero-btns">
              <button
                type="button"
                className="btn-hack"
                onClick={onOpenShell}
              >
                &gt;_ Open Terminal
              </button>
              <a
                href="#projects"
                className="btn-outline"
                onMouseEnter={triggerExploreScramble}
                onClick={(e) => {
                  if (onExploreProjects) {
                    e.preventDefault();
                    onExploreProjects();
                  }
                }}
              >
                {exploreLabel}
              </a>
              <button type="button" className="btn-outline" onClick={triggerGlitch}>
                Ping Signal
              </button>
            </div>

            <div className="hero-telemetry-bar">
              <span>
                <strong>04</strong> DEPLOYED BUILDS
              </span>
              <span>
                <strong>WEB2 + WEB3</strong> STACK
              </span>
              <span>
                <strong>CTRL+K</strong> TERMINAL SHELL
              </span>
            </div>
          </div>

          <div data-reveal="" data-delay="1">
            <CyberMonitor glitchPulse={glitchPulse} onSignalPing={triggerGlitch} />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Home;
