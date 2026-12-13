import '../css/Projects.css';

const PROJECT_LIST = [
  {
    id: 1,
    code: 'PRJ // 01',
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
    code: 'PRJ // 02',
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
    code: 'PRJ // 03',
    category: 'EMERGENCY COORDINATION',
    isAlert: true,
    title: 'RESQ Platform',
    description:
      'A real-time disaster response app built with React Native Expo. Connects citizens, NGOs, and government agencies with AI-driven disaster prediction, geolocation-based SOS alerts, and coordinated rescue dashboards.',
    tags: ['React Native (Expo)', 'Node.js', 'Express', 'MongoDB', 'WebSocket'],
    link: 'https://expo.dev/accounts/jayasurya.26it/projects/RescueApp/builds/e9e3dfc7-9e97-491b-aff0-0ae387ad5f92',
    github: 'https://github.com/jayasurya0007/ResQ-Mobile',
  },
  {
    id: 4,
    code: 'PRJ // 04',
    category: 'ENCRYPTED STREAMING',
    title: 'StreamSyncJJ',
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
    <div className="dark-section">
      <div className="container">
        <div className="section-header-dark">
          <h2 className="section-title-lg">MY PROJECTS</h2>
          <span className="section-code">SEC. 03 // DEPLOYMENTS [04]</span>
        </div>

        <div className="projects-grid">
          {PROJECT_LIST.map((project) => (
            <article className="project-card" key={project.id}>
              <div>
                <div className="project-top">
                  <span>{project.code}</span>
                  <span className={project.isAlert ? 'badge-alert' : ''}>
                    {project.category}
                  </span>
                </div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>
                <div className="tag-list">
                  {project.tags.map((tag) => (
                    <span className="tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="project-links">
                <a href={project.link} target="_blank" rel="noopener noreferrer">
                  View Project <span aria-hidden="true">↗</span>
                </a>
                <a href={project.github} target="_blank" rel="noopener noreferrer">
                  Source Code <span aria-hidden="true">↗</span>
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
