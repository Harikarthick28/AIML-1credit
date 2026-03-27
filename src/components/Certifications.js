import React from 'react';

const certificationsData = [
  { icon: '🏅', name: 'NPTEL — Introduction to IoT 4.0', issuer: 'NPTEL · Elite' },
  { icon: '🏅', name: 'NPTEL — Design Thinking Primer', issuer: 'NPTEL · Elite' },
  { icon: '🥈', name: 'NPTEL — Practical Cybersecurity', issuer: 'NPTEL · Elite + Silver' },
  { icon: '☁️', name: 'Oracle Cloud Infrastructure AI Certificate', issuer: 'Oracle' },
  { icon: '⚙️', name: 'AWS & DevOps Workshop', issuer: 'EC2, VPC, DNS, CI/CD' }
];

export default function Certifications() {
  return (
    <section id="certifications">
      <div className="section-label reveal">Credentials</div>
      <h2 className="section-title reveal">Certifications &amp; <span>Achievements</span></h2>
      <div className="cert-grid reveal">
        {certificationsData.map((cert, idx) => (
          <div key={idx} className="cert-card">
            <div className="cert-icon">{cert.icon}</div>
            <div>
              <div className="cert-name">{cert.name}</div>
              <div className="cert-issuer">{cert.issuer}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
