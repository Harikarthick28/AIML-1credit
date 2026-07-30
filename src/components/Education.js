import React from 'react';

const educationData = [
  {
    year: '2023 — 2027',
    degree: 'B.E. Artificial Intelligence & Machine Learning',
    school: 'K S Rangasamy College of Technology',
    score: '🎓 CGPA: 7.86'
  },
  {
    year: '2022 — 2023',
    degree: 'Higher Secondary Education (Class XII)',
    school: 'KSR Matric Hr Sec School, Tiruchengode',
    score: '📊 86.6%'
  }
];

export default function Education() {
  return (
    <section id="education">
      <div className="section-label reveal">Academic Background</div>
      <h2 className="section-title reveal">My <span>Education</span></h2>
      <div className="edu-grid reveal">
        {educationData.map((edu, idx) => (
          <div key={idx} className="edu-card">
            <div className="edu-year">{edu.year}</div>
            <div className="edu-degree">{edu.degree}</div>
            <div className="edu-school">{edu.school}</div>
            <div className="edu-score">{edu.score}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
