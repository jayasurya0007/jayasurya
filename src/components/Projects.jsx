import { useState } from 'react';
import { useScramble } from '../hooks/useScramble';
import '../css/Projects.css';

const FILTERS = [
  { id: 'all', label: 'ALL [04]' },
  { id: 'web3', label: 'WEB3 / AI' },
  { id: 'fullstack', label: 'FULL-STACK' },
  { id: 'mobile', label: 'MOBILE' },
];

const PROJECT_LIST = [
  {
    id: 1,
    code: '[0x01]',
    filter: ['web3', 'fullstack'],
    category: 'AI + BLOCKCHAIN',
    title: 'Twin AI',
    description:
      'Ownable, Personalized AI Clones on Blockchain. Create, train, and deploy your AI twin with unique personality traits and skills. Interact with your twin in a virtual world, powered by advanced AI algorithms.',
    architecture: 'Next.js 14 frontend + GraphQL + Groq inference + Solidity contracts on Base + IPFS metadata.',
    tags: ['Next.js 14', 'Node.js', 'GraphQL', 'Base', 'Groq API', 'IPFS', 'Solidity'],
    link: 'https://ai-twin-xi.vercel.app/',
    github: 'https://github.com/jayasurya0007/ai-twin',
  },
  {
    id: 2,
    code: '[0x02]',
    filter: ['web3'],
    category: 'NFT VERIFICATION',
    title: 'Anti-Fake',
    description:
      'Anti-Fake is a blockchain-powered platform that enables institutions to issue verifiable academic certificates as NFTs, helping to eliminate fraud and streamline certificate verification processes.',
    architecture: 'Smart-contract NFT minting & verification via Ethers.js on Lukso with IPFS document pinning.',
    tags: ['Next.js 14', 'Node.js', 'Ethers.js', 'Solidity', 'IPFS', 'Lukso'],
    link: 'https://lukso-dapp-dusky.vercel.app/',
    github: 'https://github.com/jayasurya0007/anti-fake-certificates',
  },
  {
    id: 3,
    code: '[0x03]',
    filter: ['mobile', 'fullstack'],
    category: 'ALERT // EMERGENCY',
    isAlert: true,
    title: 'RESQ – Emergency Coordination Platform 🚨',
    description:
      'A real-time disaster response app built with React Native Expo. Connects citizens, NGOs, and government agencies with AI-driven disaster prediction, geolocation-based SOS alerts, and coordinated rescue dashboards.',
    architecture: 'React Native Expo mobile client + WebSocket SOS dispatch + Node/Express + MongoDB.',
    tags: ['React Native (Expo)', 'Node.js', 'Express', 'MongoDB', 'WebSocket'],
    link: 'https://expo.dev/accounts/jayasurya.26it/projects/RescueApp/builds/e9e3dfc7-9e97-491b-aff0-0ae387ad5f92',
    github: 'https://github.com/jayasurya0007/ResQ-Mobile',
  },
  {
    id: 4,
    code: '[0x04]',
    filter: ['fullstack'],
    category: 'LIVE STREAM // AWS',
    title: 'StreamSyncJJ – Synchronized Live Streaming Platform',
    description:
      'A fully synchronized, encrypted live-streaming platform built for webinars, events, and broadcasts. Features real-time chat, seamless playback sync across viewers, and secure video delivery with AWS.',
    architecture: 'FFmpeg HLS transcoding pipeline + AWS S3 & CloudFront delivery + WebSocket playback sync.',
    tags: [
      'React',
      'Node.js',
      'Express',
      'MongoDB',
      'WebSockets',
      'FFmpeg',
      'HLS',
      'AWS S3 + CloudFront',
    ],
    link: 'https://devfolio.co/projects/streamsyncjj-530c',
    github: 'https://github.com/jayasurya0007/streamsync',
  },
];

const ProjectCard = ({ project }) => {
  const { displayText, trigger } = useScramble(project.title);
  const [inspecting, setInspecting] = useState(false);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <article
      className="proj-card"
      onMouseEnter={trigger}
      onMouseMove={handleMouseMove}
    >
      <div>
        <div className="proj-meta">
          <span>{project.code}</span>
          <span className={project.isAlert ? 'tag-alert' : 'tag-live'}>
            {project.category}
          </span>
        </div>

        <h3 className="proj-name">{displayText}</h3>
        <p className="proj-desc">{project.description}</p>

        {inspecting && (
          <div className="proj-inspect-box">
            <span>ARCHITECTURE_NOTE:</span> {project.architecture}
          </div>
        )}

        <div className="stack-tags">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </div>

      <div className="proj-links">
        <a href={project.link} target="_blank" rel="noopener noreferrer">
          ./view_project →
        </a>
        <a href={project.github} target="_blank" rel="noopener noreferrer">
          ./source_code →
        </a>
        <button
          type="button"
          className="proj-inspect-btn"
          onClick={() => setInspecting((prev) => !prev)}
          aria-expanded={inspecting}
        >
          {inspecting ? '[-HIDE]' : '[+INSPECT]'}
        </button>
      </div>
    </article>
  );
};

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleProjects =
    activeFilter === 'all'
      ? PROJECT_LIST
      : PROJECT_LIST.filter((p) => p.filter.includes(activeFilter));

  return (
    <div className="sec">
      <div className="wrap">
        <div className="sec-head" data-reveal="">
          <h2 className="sec-title glitch-text" data-glitch="My Projects">
            My Projects
          </h2>
          <span className="sec-cmd">$ ls -la ./builds/</span>
        </div>

        <div className="proj-filter-bar" role="tablist" aria-label="Filter projects by domain">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={activeFilter === f.id}
              className={`proj-filter-btn ${activeFilter === f.id ? 'active' : ''}`}
              onClick={() => setActiveFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="proj-grid" data-reveal="" data-delay="1">
          {visibleProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;
