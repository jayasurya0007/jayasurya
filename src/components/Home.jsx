import { useEffect, useRef, useState } from 'react';
import DitherCanvas from './DitherCanvas';
import '../css/Home.css';

const Home = () => {
  const [glitchPulse, setGlitchPulse] = useState(0);
  const [isBursting, setIsBursting] = useState(false);
  const burstTimerRef = useRef(null);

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
      }, 400);
    });
  };

  return (
    <header className="hero">
      <div className="wrap">
        <div className="cmd-line">
          <strong>$</strong> whoami &amp;&amp; cat profile.sys
        </div>

        <div className="hero-grid">
          <div>
            <h1
              className={`hero-title glitch-text ${isBursting ? 'glitch-trigger' : ''}`}
              data-glitch="HELLO, I'M JAYASURYA"
            >
              HELLO, I&apos;M
              <span className="sub-line">JAYASURYA</span>
            </h1>
            <div className="hero-role">Full Stack Crafter | Code alchemist</div>
            <p className="hero-bio">
              Turning coffee into scalable web apps with pixel-perfect UI and rock-solid backend
              logic. I design experiences, not just websites.
            </p>
            <div className="hero-btns">
              <button type="button" className="btn-outline" onClick={triggerGlitch}>
                Trigger Glitch
              </button>
            </div>
          </div>

          <DitherCanvas glitchPulse={glitchPulse} onTriggerGlitch={triggerGlitch} />
        </div>
      </div>
    </header>
  );
};

export default Home;
