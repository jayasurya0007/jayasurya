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
    <div className="dark-band exp-band">
      <div className="container">
        <div className="band-head-dark">
          <h2 className="band-title">Work Experience</h2>
          <span className="band-note">04 / EXPERIENCE</span>
        </div>

        {EXPERIENCES.map((exp) => (
          <article className="exp-box" key={exp.id}>
            <div className="exp-top">
              <div>
                <h3>{exp.role}</h3>
                <div className="exp-company">{exp.company}</div>
              </div>
              <div className="exp-date">{exp.duration}</div>
            </div>

            <p>{exp.description}</p>
            <div className="exp-resp-heading">Key Responsibilities:</div>
            <ul>
              {exp.responsibilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}

        <div className="blog-link-wrap">
          <div className="blog-link-row">
            <div>
              <span className="blog-meta">BLOG · {FEATURED_STORY.date}</span>
              <div>{FEATURED_STORY.title}</div>
            </div>
            <button
              type="button"
              className="blog-toggle-btn"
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
