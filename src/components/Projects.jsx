import '../css/Projects.css';

const PROJECT_LIST = [
  {
    id: 1,
    index: '01',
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
    index: '02',
    category: 'WEB3 / NFT',
    title: 'Anti-Fake',
    description:
      'Anti-Fake is a blockchain-powered platform that enables institutions to issue verifiable academic certificates as NFTs, helping to eliminate fraud and streamline certificate verification processes.',
    tags: ['Next.js 14', 'Node.js', 'Ethers.js', 'Solidity', 'IPFS', 'Lukso'],
    link: 'https://lukso-dapp-dusky.vercel.app/',
    github: 'https://github.com/jayasurya0007/anti-fake-certificates',
  },
  {
    id: 3,
    index: '03',
    category: 'MOBILE / REAL-TIME',
    title: 'RESQ – Emergency Coordination Platform 🚨',
    description:
      'A real-time disaster response app built with React Native Expo. Connects citizens, NGOs, and government agencies with AI-driven disaster prediction, geolocation-based SOS alerts, and coordinated rescue dashboards.',
    tags: ['React Native (Expo)', 'Node.js', 'Express', 'MongoDB', 'WebSocket'],
    link: 'https://expo.dev/accounts/jayasurya.26it/projects/RescueApp/builds/e9e3dfc7-9e97-491b-aff0-0ae387ad5f92',
    github: 'https://github.com/jayasurya0007/ResQ-Mobile',
  },
  {
    id: 4,
    index: '04',
    category: 'STREAMING / AWS',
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
    <div className="dark-band">
      <div className="container">
        <div className="band-head-dark">
          <h2 className="band-title">My Projects</h2>
          <span className="band-note">02 / SELECTED WORK</span>
        </div>

        <div className="projects-grid">
          {PROJECT_LIST.map((project) => (
            <article className="card" key={project.id}>
              <div>
                <div className="card-index">
                  <span>{project.index}</span>
                  <span>{project.category}</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>

              <div className="card-links">
                <a href={project.link} target="_blank" rel="noopener noreferrer">
                  View Project
                </a>
                <a href={project.github} target="_blank" rel="noopener noreferrer">
                  Source Code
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
