import { useState } from 'react';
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
  faFigma,
} from '@fortawesome/free-brands-svg-icons';
import { faDatabase, faCode } from '@fortawesome/free-solid-svg-icons';
import { solidityIcon } from '../assets';
import '../css/Skills.css';

const SKILL_GROUPS = [
  {
    id: 'frontend',
    category: '// Frontend Development',
    signal: 92,
    skills: [
      { name: 'ReactJS', icon: faReact },
      { name: 'HTML/CSS', icon: [faHtml5, faCss3Alt] },
      { name: 'Bootstrap', icon: faBootstrap },
      { name: 'JavaScript', icon: faJs },
    ],
  },
  {
    id: 'backend',
    category: '// Backend Development',
    signal: 90,
    skills: [
      { name: 'Node.js', icon: faNodeJs },
      { name: 'Express.js', icon: faCode },
      { name: 'MongoDB', icon: faDatabase },
      { name: 'Mongoose', icon: faDatabase },
      { name: 'SQL', icon: faDatabase },
      { name: 'Python', icon: faPython },
      { name: 'PostgreSQL', icon: faDatabase },
      { name: 'REST API', icon: faCode },
    ],
  },
  {
    id: 'blockchain',
    category: '// Blockchain',
    signal: 84,
    skills: [
      { name: 'Solidity', icon: solidityIcon },
      { name: 'Ethers.js', icon: 'https://files.svgcdn.io/logos/ethers.svg' },
    ],
  },
  {
    id: 'tools',
    category: '// Tools & Platforms',
    signal: 88,
    skills: [
      { name: 'Git', icon: faGitAlt },
      { name: 'GitHub', icon: faGithub },
      { name: 'AWS', icon: faAws },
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
        className="chip-img-icon"
        aria-hidden="true"
        onError={(e) => {
          e.currentTarget.style.display = 'none';
        }}
      />
    );
  }

  if (Array.isArray(skill.icon)) {
    return (
      <span className="chip-combined-icons" aria-hidden="true">
        {skill.icon.map((icon, i) => (
          <FontAwesomeIcon key={i} icon={icon} />
        ))}
      </span>
    );
  }

  return <FontAwesomeIcon icon={skill.icon} aria-hidden="true" />;
};

const Skills = () => {
  const [selectedGroup, setSelectedGroup] = useState('all');

  return (
    <div className="sec">
      <div className="wrap">
        <div className="sec-head" data-reveal="">
          <h2 className="sec-title glitch-text" data-glitch="Technical Skills">
            Technical Skills
          </h2>
          <span className="sec-cmd">$ env --list-capabilities</span>
        </div>

        <div className="skills-filter-bar" role="tablist" aria-label="Highlight skill category">
          <button
            type="button"
            role="tab"
            aria-selected={selectedGroup === 'all'}
            className={`skill-filter-btn ${selectedGroup === 'all' ? 'active' : ''}`}
            onClick={() => setSelectedGroup('all')}
          >
            ALL MODULES
          </button>
          {SKILL_GROUPS.map((g) => (
            <button
              key={g.id}
              type="button"
              role="tab"
              aria-selected={selectedGroup === g.id}
              className={`skill-filter-btn ${selectedGroup === g.id ? 'active' : ''}`}
              onClick={() => setSelectedGroup(g.id)}
            >
              {g.id.toUpperCase()}
            </button>
          ))}
        </div>

        <div className="skills-grid">
          {SKILL_GROUPS.map((group, idx) => {
            const isDimmed = selectedGroup !== 'all' && selectedGroup !== group.id;
            return (
              <div
                className={`skill-panel ${isDimmed ? 'dimmed' : ''}`}
                key={group.id}
                data-reveal=""
                data-delay={String(idx + 1)}
              >
                <div className="skill-panel-head">
                  <h3 className="skill-cat-title">{group.category}</h3>
                  <span className="skill-signal">{group.signal}%</span>
                </div>

                <div className="skill-meter" aria-hidden="true">
                  <div className="skill-meter-fill" style={{ width: `${group.signal}%` }} />
                </div>

                <div className="skill-chips">
                  {group.skills.map((skill) => (
                    <span className="skill-chip" key={skill.name}>
                      <span className="chip-icon">{renderSkillIcon(skill)}</span>
                      <span>{skill.name}</span>
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Skills;
