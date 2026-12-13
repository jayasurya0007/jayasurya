import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faReact,
  faHtml5,
  faCss3Alt,
  faJs,
  faBootstrap,
  faNodeJs,
  faPython,
  faGitAlt,
  faGithub,
  faAws,
  faDocker,
  faFigma,
} from '@fortawesome/free-brands-svg-icons';
import { faDatabase, faCode, faCube } from '@fortawesome/free-solid-svg-icons';
import { solidityIcon } from '../assets';
import '../css/Skills.css';

const SKILL_CATEGORIES = [
  {
    index: '01',
    category: 'Frontend Development',
    skills: [
      { name: 'ReactJS', icon: faReact },
      { name: 'Next.js', icon: faCode },
      { name: 'JavaScript', icon: faJs },
      { name: 'TypeScript', icon: faCode },
      { name: 'HTML / CSS', icon: [faHtml5, faCss3Alt] },
      { name: 'Bootstrap', icon: faBootstrap },
    ],
  },
  {
    index: '02',
    category: 'Backend Development',
    skills: [
      { name: 'Node.js', icon: faNodeJs },
      { name: 'Express.js', icon: faCode },
      { name: 'MongoDB', icon: faDatabase },
      { name: 'Mongoose', icon: faDatabase },
      { name: 'PostgreSQL', icon: faDatabase },
      { name: 'SQL', icon: faDatabase },
      { name: 'Python', icon: faPython },
      { name: 'REST API', icon: faCode },
    ],
  },
  {
    index: '03',
    category: 'Blockchain & Web3',
    skills: [
      { name: 'Solidity', icon: solidityIcon },
      { name: 'Ethers.js', icon: 'https://files.svgcdn.io/logos/ethers.svg' },
      { name: 'Hardhat', icon: faCube },
      { name: 'IPFS', icon: faCube },
    ],
  },
  {
    index: '04',
    category: 'Tools & Platforms',
    skills: [
      { name: 'Git', icon: faGitAlt },
      { name: 'GitHub', icon: faGithub },
      { name: 'AWS', icon: faAws },
      { name: 'Docker', icon: faDocker },
      { name: 'Figma', icon: faFigma },
    ],
  },
];

const renderSkillIcon = (skill) => {
  if (typeof skill.icon === 'string') {
    return (
      <img
        src={skill.icon}
        alt=""
        className="skill-img-icon"
        aria-hidden="true"
        onError={(e) => {
          e.currentTarget.style.display = 'none';
        }}
      />
    );
  }

  if (Array.isArray(skill.icon)) {
    return (
      <span className="combined-icons" aria-hidden="true">
        {skill.icon.map((icon, i) => (
          <FontAwesomeIcon key={i} icon={icon} />
        ))}
      </span>
    );
  }

  return <FontAwesomeIcon icon={skill.icon} aria-hidden="true" />;
};

const Skills = () => {
  return (
    <div className="light-section scanlines">
      <div className="container">
        <div className="section-header-light">
          <h2 className="section-title-lg">TECHNICAL SKILLS</h2>
          <span className="section-code">SEC. 04 // CAPABILITY MATRIX</span>
        </div>

        <div className="skills-matrix">
          {SKILL_CATEGORIES.map((group) => (
            <div className="skill-col" key={group.index}>
              <div className="skill-num">{group.index}</div>
              <h3 className="skill-cat">{group.category}</h3>
              <div className="skill-items">
                {group.skills.map((skill) => (
                  <span className="skill-pill" key={skill.name}>
                    <span className="skill-pill-icon">{renderSkillIcon(skill)}</span>
                    <span>{skill.name}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="halftone-footer-rule" aria-hidden="true">
          <div className="halftone-dots" />
          <span className="halftone-label">SPEC SHEET // VERIFIED STACK</span>
        </div>
      </div>
    </div>
  );
};

export default Skills;
