import '../css/Skills.css';

const SKILL_GROUPS = [
  {
    category: '// Frontend Development',
    skills: ['ReactJS', 'HTML/CSS', 'Bootstrap', 'JavaScript'],
  },
  {
    category: '// Backend Development',
    skills: [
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
    category: '// Blockchain',
    skills: ['Solidity', 'Ethers.js'],
  },
  {
    category: '// Tools & Platforms',
    skills: ['Git', 'GitHub', 'AWS', 'Figma'],
  },
];

const Skills = () => {
  return (
    <div className="sec">
      <div className="wrap">
        <div className="sec-head">
          <h2 className="sec-title glitch-text" data-glitch="Technical Skills">
            Technical Skills
          </h2>
          <span className="sec-cmd">$ env --list-capabilities</span>
        </div>

        <div className="skills-grid">
          {SKILL_GROUPS.map((group) => (
            <div className="skill-panel" key={group.category}>
              <h3 className="skill-cat-title">{group.category}</h3>
              <div className="skill-chips">
                {group.skills.map((skill) => (
                  <span className="skill-chip" key={skill}>
                    {skill}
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
