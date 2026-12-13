import { useState } from 'react';
import '../css/Experience.css';

const EXPERIENCES = [
  {
    id: 1,
    code: 'EXP // 01',
    role: 'AI / ML Intern',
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

const FEATURED_DISPATCH = {
  code: 'LATEST STORY',
  date: '2025-03-07 – 2025-03-09',
  title: 'Design Spark Challenge: A Journey Beyond Code',
  excerpt:
    'Reflections on a 48-hour hackathon hosted by Intellect Design Arena that reshaped how I approach problems—spending 8 hours on Design Thinking, persona mapping, and stakeholder discovery before writing a single line of code.',
  author: 'Jayasurya R — Full-Stack Developer',
};

const Experience = () => {
  const [dispatchOpen, setDispatchOpen] = useState(false);

  return (
    <div className="dark-section experience-section">
      <div className="container">
        <div className="section-header-dark">
          <h2 className="section-title-lg">WORK EXPERIENCE</h2>
          <span className="section-code">SEC. 05 // FIELD LOG</span>
        </div>

        <div className="experience-timeline">
          {EXPERIENCES.map((exp) => (
            <article className="exp-row" key={exp.id}>
              <div>
                <div className="exp-code">{exp.code}</div>
                <div className="exp-meta">{exp.duration}</div>
                <div className="exp-company">{exp.company}</div>
              </div>

              <div>
                <h3 className="exp-role">{exp.role}</h3>
                <p className="exp-desc">{exp.description}</p>
                <div className="exp-resp-title">KEY RESPONSIBILITIES</div>
                <ul className="exp-list">
                  {exp.responsibilities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className="blog-dispatch">
          <div className="blog-banner">
            <div>
              <span className="dispatch-meta">
                {FEATURED_DISPATCH.code} • {FEATURED_DISPATCH.date}
              </span>
              <div className="dispatch-title">{FEATURED_DISPATCH.title}</div>
            </div>
            <button
              type="button"
              className="dispatch-toggle"
              onClick={() => setDispatchOpen((prev) => !prev)}
              aria-expanded={dispatchOpen}
            >
              {dispatchOpen ? 'CLOSE ×' : 'READ MORE ↗'}
            </button>
          </div>

          {dispatchOpen && (
            <div className="dispatch-drawer">
              <p>{FEATURED_DISPATCH.excerpt}</p>
              <div className="dispatch-author">— {FEATURED_DISPATCH.author}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Experience;
