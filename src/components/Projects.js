import React from 'react';

const projectsData = [
  {
    num: '01',
    badge: '🏆 College Selected · MSME Initiative',
    title: 'BoatGuard — AI Load Monitor for Safer Sea Tourism',
    desc: 'Proposed an AI-based system to monitor boat load and detect overcapacity to prevent maritime accidents. Selected at college level under the MSME innovation initiative.',
    tech: ['AI', 'Safety Systems', 'IoT']
  },
  {
    num: '02',
    badge: '',
    title: 'Potato Leaf Disease Detection using Vision Transformer',
    desc: 'Deep learning model to detect potato leaf diseases using Vision Transformer (ViT). Trained on image datasets to classify healthy vs diseased leaves with real-time prediction.',
    tech: ['Python', 'PyTorch', 'Vision Transformer', 'Image Processing']
  },
  {
    num: '03',
    badge: '',
    title: 'RAG-based Question Answering System',
    desc: 'Local QA system using Phi-3 SLM with document retrieval pipeline to reduce hallucinations and improve response relevance and accuracy.',
    tech: ['Python', 'Phi-3 SLM', 'RAG', 'Ollama']
  },
  {
    num: '04',
    badge: '',
    title: 'Travel Planner Web Application',
    desc: 'Itinerary planner that generates day-wise travel plans tailored to user preferences — destinations, duration, and interests — with a clean web interface.',
    tech: ['HTML', 'CSS', 'JavaScript']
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
