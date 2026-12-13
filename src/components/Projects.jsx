import '../css/Projects.css';

const PROJECT_LIST = [
  {
    id: 1,
    code: '[0x01]',
    category: 'AI + BLOCKCHAIN',
    title: 'Twin AI',
    description:
      'Ownable, Personalized AI Clones on Blockchain. Create, train, and deploy your AI twin with unique personality traits and skills. Interact with your twin in a virtual world, powered by advanced AI algorithms.',
    tags: ['Next.js 14', 'Node.js', 'GraphQL', 'Base', 'Groq API', 'IPFS', 'Solidity'],
    link: 'https://ai-twin-xi.vercel.app/',
    github: 'https://github.com/jayasurya0007/ai-twin',
  },
  {
    id: 2,
    code: '[0x02]',
    category: 'NFT VERIFICATION',
    title: 'Anti-Fake',
    description:
      'Anti-Fake is a blockchain-powered platform that enables institutions to issue verifiable academic certificates as NFTs, helping to eliminate fraud and streamline certificate verification processes.',
    tags: ['Next.js 14', 'Node.js', 'Ethers.js', 'Solidity', 'IPFS', 'Lukso'],
    link: 'https://lukso-dapp-dusky.vercel.app/',
    github: 'https://github.com/jayasurya0007/anti-fake-certificates',
  },
  {
    id: 3,
    code: '[0x03]',
    category: 'ALERT // EMERGENCY',
    isAlert: true,
    title: 'RESQ – Emergency Coordination Platform 🚨',
    description:
      'A real-time disaster response app built with React Native Expo. Connects citizens, NGOs, and government agencies with AI-driven disaster prediction, geolocation-based SOS alerts, and coordinated rescue dashboards.',
    tags: ['React Native (Expo)', 'Node.js', 'Express', 'MongoDB', 'WebSocket'],
    link: 'https://expo.dev/accounts/jayasurya.26it/projects/RescueApp/builds/e9e3dfc7-9e97-491b-aff0-0ae387ad5f92',
    github: 'https://github.com/jayasurya0007/ResQ-Mobile',
  },
  {
    id: 4,
    code: '[0x04]',
    category: 'LIVE STREAM // AWS',
    title: 'StreamSyncJJ – Synchronized Live Streaming Platform',
    description:
      'A fully synchronized, encrypted live-streaming platform built for webinars, events, and broadcasts. Features real-time chat, seamless playback sync across viewers, and secure video delivery with AWS.',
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

const Projects = () => {
  return (
    <div className="sec">
      <div className="wrap">
        <div className="sec-head">
          <h2 className="sec-title glitch-text" data-glitch="My Projects">
            My Projects
          </h2>
          <span className="sec-cmd">$ ls -la ./builds/</span>
        </div>

        <div className="proj-grid">
          {PROJECT_LIST.map((project) => (
            <article className="proj-card" key={project.id}>
              <div>
                <div className="proj-meta">
                  <span>{project.code}</span>
                  <span className={project.isAlert ? 'tag-alert' : 'tag-live'}>
                    {project.category}
                  </span>
                </div>
                <h3 className="proj-name">{project.title}</h3>
                <p className="proj-desc">{project.description}</p>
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
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;
