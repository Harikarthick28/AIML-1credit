import React from 'react';

const experienceData = [
  {
    date: 'Dec 2025 — Jan 2026',
    company: 'Vincilium Technologies Pvt. Ltd.',
    role: 'AI/ML Intern · Chennai',
    tasks: [
      'Developed a Retrieval-Augmented Generation (RAG) application using the Phi-3 Small Language Model for document-based question answering.',
      'Built a document retrieval pipeline using vector embeddings to retrieve relevant context and generate accurate responses.'
    ]
  },
  {
    date: 'Apr 2025 — Jun 2025',
    company: 'Google AI/ML Virtual Internship',
    role: 'ML Intern · Remote',
    tasks: [
      'Gained hands-on experience in machine learning concepts, data preprocessing, and model development through guided projects.',
      'Strengthened practical understanding of real-world AI/ML workflows and best practices.'
    ]
  }
];

export default function Experience() {
  return (
    <section id="experience">
      <div className="section-label reveal">Work History</div>
      <h2 className="section-title reveal"><span>Experience</span></h2>
      <div className="exp-timeline reveal">
        {experienceData.map((exp, idx) => (
          <div key={idx} className="exp-item">
            <div className="exp-date">{exp.date}</div>
            <div className="exp-company">{exp.company}</div>
            <div className="exp-role">{exp.role}</div>
            <ul className="exp-list">
              {exp.tasks.map((task, i) => (
                <li key={i}>{task}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
