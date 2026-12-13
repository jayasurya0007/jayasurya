import '../css/Skills.css';

const SKILL_GROUPS = [
  {
    index: '01',
    label: 'Frontend Development',
    items: ['ReactJS', 'HTML/CSS', 'Bootstrap', 'JavaScript', 'TypeScript'],
  },
  {
    index: '02',
    label: 'Backend Development',
    items: [
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'SQL',
      'Python',
      'PostgreSQL',
      'REST API',
    ],
  },
  {
    index: '03',
    label: 'Blockchain',
    items: ['Solidity', 'Ethers.js', 'Hardhat'],
  },
  {
    index: '04',
    label: 'Tools & Platforms',
    items: ['Git', 'GitHub', 'AWS', 'Figma'],
  },
];

const Skills = () => {
  return (
    <div className="light-band scanlines">
      <div className="container">
        <div className="band-head-light">
          <h2 className="band-title">Technical Skills</h2>
          <span className="band-note">03 / STACK</span>
        </div>

        <div className="skills-grid">
          {SKILL_GROUPS.map((group) => (
            <div className="skill-group" key={group.index}>
              <div className="skill-num">{group.index}</div>
              <h3 className="skill-label">{group.label}</h3>
              <div className="skill-list">
                {group.items.map((item) => (
                  <span className="skill-item" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Skills;
