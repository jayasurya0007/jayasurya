import { useState } from 'react';
import '../css/About.css';

const DIAGNOSTIC_TABS = {
  whoami: [
    { key: 'ROLE', val: 'Full Stack Developer' },
    { key: 'FOCUS', val: 'Web Apps + Web3 dApps' },
    { key: 'CORE', val: 'React · Node.js · MongoDB' },
    { key: 'CHAIN', val: 'Solidity · Ethers.js · IPFS' },
  ],
  stack: [
    { key: 'UI_LAYER', val: 'React 19 · Next.js 14 · Expo' },
    { key: 'API_LAYER', val: 'Node.js · Express · GraphQL' },
    { key: 'DATA_LAYER', val: 'MongoDB · PostgreSQL · SQL' },
    { key: 'CLOUD_OPS', val: 'AWS S3 · CloudFront · HLS' },
  ],
  status: [
    { key: 'BUILDS_SHIPPED', val: '04 Production Apps' },
    { key: 'EXPERIENCE', val: 'AI/ML & Computer Vision' },
    { key: 'SIGNAL_STATE', val: 'ONLINE // COLLAB_OPEN' },
    { key: 'LATENCY', val: '< 12ms // READY' },
  ],
};

const About = () => {
  const [activeTab, setActiveTab] = useState('whoami');

  return (
    <div className="sec">
      <div className="wrap">
        <div className="sec-head" data-reveal="">
          <h2 className="sec-title glitch-text" data-glitch="About Me">
            About Me
          </h2>
          <span className="sec-cmd">$ cat ./about.txt</span>
        </div>

        <div className="about-grid">
          <div className="about-box" data-reveal="" data-delay="1">
            <div className="about-label">// DEVELOPER PROFILE</div>
            <p>
              A full-stack developer who builds scalable web applications using React, Node.js, and
              MongoDB. I specialize in creating efficient digital solutions with clean, maintainable
              code.
            </p>
            <p className="about-chain">
              &gt; Currently exploring blockchain technology, building dApps and writing smart
              contracts in Solidity.
            </p>
          </div>

          <aside className="diag-panel" data-reveal="" data-delay="2">
            <div className="diag-header">
              <span>SYS_DIAGNOSTICS</span>
              <div className="diag-tabs" role="tablist" aria-label="System diagnostics tabs">
                {Object.keys(DIAGNOSTIC_TABS).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab}
                    className={`diag-tab ${activeTab === tab ? 'active' : ''}`}
                    onClick={() => setActiveTab(tab)}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="diag-rows">
              {DIAGNOSTIC_TABS[activeTab].map((row) => (
                <div className="diag-row" key={row.key}>
                  <span>{row.key}</span>
                  <strong>{row.val}</strong>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default About;
