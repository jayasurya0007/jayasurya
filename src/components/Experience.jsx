import { useState } from 'react';
import '../css/Experience.css';

const EXPERIENCES = [
  {
    id: 1,
    role: 'AI/ML Intern',
    company: 'Innovate Intern',
    duration: 'March 2024 – May 2024',
    description:
      'Worked on machine learning and computer vision projects, gaining hands-on experience in intelligent system development and deployment.',
    responsibilities: [
      'Developed a human motion detection system using OpenCV and Python',
      'Applied computer vision techniques to analyze real-time video streams',
    ],
  },
];

const FEATURED_STORY = {
  date: '2025-03-07 – 2025-03-09',
  title: 'Design Spark Challenge: A Journey Beyond Code',
  excerpt:
    'Reflections on a 48-hour hackathon hosted by Intellect Design Arena that reshaped how I approach problems—spending 8 hours on Design Thinking, persona mapping, and stakeholder discovery before writing a single line of code.',
  author: 'Jayasurya R — Full-Stack Developer',
};

const Experience = () => {
  const [storyOpen, setStoryOpen] = useState(false);

  return (
    <div className="sec">
      <div className="wrap">
        <div className="sec-head" data-reveal="">
          <h2 className="sec-title glitch-text" data-glitch="Work Experience">
            Work Experience
          </h2>
          <span className="sec-cmd">$ history | grep intern</span>
        </div>

        <div className="timeline-trace" data-reveal="" data-delay="1">
          {EXPERIENCES.map((exp) => (
            <article className="exp-card" key={exp.id}>
              <span className="timeline-node" aria-hidden="true" />
              <div className="exp-header">
                <h3>{exp.role}</h3>
                <span className="exp-period">{exp.duration}</span>
              </div>
              <div className="exp-company">{exp.company}</div>
              <p>{exp.description}</p>
              <div className="resp-label">Key Responsibilities:</div>
              <ul>
                {exp.responsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="blog-strip-wrap" data-reveal="" data-delay="2">
          <div className="blog-strip">
            <div>
              <small>LOG_01 // {FEATURED_STORY.date}</small>
              <span>{FEATURED_STORY.title}</span>
            </div>
            <button
              type="button"
              className="blog-toggle"
              onClick={() => setStoryOpen((prev) => !prev)}
              aria-expanded={storyOpen}
            >
              {storyOpen ? 'Close ×' : 'Read more →'}
            </button>
          </div>

          {storyOpen && (
            <div className="blog-drawer">
              <p>{FEATURED_STORY.excerpt}</p>
              <div className="blog-author">— {FEATURED_STORY.author}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Experience;
