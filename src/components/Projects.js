import React from 'react';

const projectsData = [
  {
    num: '01',
    badge: '🛡️ Full-Stack Web App',
    title: 'Digital Legacy Vault Management System',
    desc: 'Built a secure web application for managing digital assets with user authentication, nominee access, and CRUD operations for personal document management.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'JavaScript']
  },
  {
    num: '02',
    badge: '🌿 AI Computer Vision',
    title: 'Potato Leaf Disease Detection using Vision Transformer',
    desc: 'Developed a ViT-based model for multi-class disease detection using 3,000+ leaf images and achieved 98.06% test accuracy with real-time validation.',
    tech: ['Python', 'PyTorch', 'Vision Transformer', 'OpenCV', 'NumPy']
  },
  {
    num: '03',
    badge: '🧠 RAG & LLM',
    title: 'RAG-based Question Answering System',
    desc: 'Built a local QA system using Phi-3 SLM with document retrieval to reduce hallucinations and improve response accuracy.',
    tech: ['Python', 'Phi-3 SLM', 'RAG', 'Ollama']
  }
];

export default function Projects() {
  return (
    <section id="projects">
      <div className="section-label reveal">My Work</div>
      <h2 className="section-title reveal">Featured <span>Projects</span></h2>
      <div className="projects-grid reveal">
        {projectsData.map((proj, idx) => (
          <div key={idx} className="project-card">
            <div className="project-num">{proj.num}</div>
            {proj.badge && <div className="project-badge">{proj.badge}</div>}
            <div className="project-title">{proj.title}</div>
            <div className="project-desc">{proj.desc}</div>
            <div className="project-tech">
              {proj.tech.map((pill, i) => (
                <span key={i} className="tech-pill">{pill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
