import React from 'react';

const skillsData = [
  {
    icon: '🧠',
    title: 'AI / ML',
    tags: ['Machine Learning', 'Deep Learning', 'Computer Vision', 'Generative AI', 'RAG', 'Phi-3 SLM', 'PyTorch']
  },
  {
    icon: '💻',
    title: 'Programming Languages',
    tags: ['Java', 'SQL', 'HTML', 'CSS', 'JavaScript', 'Python']
  },
  {
    icon: '🔧',
    title: 'Tools & Platforms',
    tags: ['GitHub', 'Google Colab', 'Power BI', 'Tableau', 'UiPath', 'Oracle Cloud']
  },
  {
    icon: '🤝',
    title: 'Soft Skills',
    tags: ['Problem Solving', 'Communication', 'Team Collaboration', 'Adaptability']
  }
];

export default function Skills() {
  return (
    <section id="skills">
      <div className="section-label reveal">Technical Skills</div>
      <h2 className="section-title reveal">What I <span>Work With</span></h2>
      <div className="skills-grid reveal">
        {skillsData.map((skill, idx) => (
          <div key={idx} className="skill-card">
            <div className="skill-card-icon">{skill.icon}</div>
            <h3>{skill.title}</h3>
            <div className="skill-tags">
              {skill.tags.map((tag, i) => (
                <span key={i} className="tag">{tag}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
