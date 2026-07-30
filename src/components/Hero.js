import React, { useEffect } from 'react';

export default function Hero() {
  useEffect(() => {
    // Animate counters when hero stats come into view
    const statsObs = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        animateCounters();
        statsObs.disconnect();
      }
    }, { threshold: 0.5 });

    const statsElement = document.querySelector('.hero-stats');
    if (statsElement) statsObs.observe(statsElement);

    return () => statsObs.disconnect();
  }, []);

  const animateCounters = () => {
    document.querySelectorAll('[data-target]').forEach(el => {
      const target = parseInt(el.dataset.target);
      let current = 0;
      const step = Math.ceil(target / 40);
      const t = setInterval(() => {
        current = Math.min(current + step, target);
        el.textContent = current + '+';
        if (current >= target) clearInterval(t);
      }, 40);
    });

    document.querySelectorAll('[data-count-float]').forEach(el => {
      const target = parseFloat(el.dataset.countFloat);
      let current = 0;
      const t = setInterval(() => {
        current = Math.min(current + 0.12, target);
        el.textContent = current.toFixed(2);
        if (current >= target) { el.textContent = target; clearInterval(t); }
      }, 30);
    });
  };

  const downloadResume = (e) => {
    e.preventDefault();
    const btn = e.target;
    btn.textContent = '⏳ Preparing...';

    const resumeFile = '/Harikarthick_Resume.pdf';
    const a = document.createElement('a');
    a.href = resumeFile;
    a.download = 'Harikarthick_Resume.pdf';
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    setTimeout(() => { btn.textContent = '✓ Downloaded!'; btn.style.color = 'var(--accent3)'; }, 400);
    setTimeout(() => { btn.textContent = '⬇ Download Resume'; btn.style.color = ''; }, 2800);
  };

  return (
    <section id="home">
      <div className="hero-grid"></div>
      <div className="hero-orb"></div>
      <div className="hero-orb2"></div>
      <div className="hero-photo">
        <img src="/hari.jpeg" alt="Hari Karthick" />
      </div>
      <div className="hero-content">
        <div className="hero-badge">
          <span className="dot"></span>
          Final-year AI &amp; ML student · Open to opportunities · Tiruchengode
        </div>
        <h1 className="hero-name">
          Hari<br /><span>Karthick P</span>
        </h1>
        <p className="hero-role">AI &amp; ML Student · Java · SQL · Web Developer</p>
        <p className="hero-desc">
          Final-year B.E. student in Artificial Intelligence and Machine Learning with knowledge of Java, SQL, and AI/ML concepts. Passionate about software development and building intelligent applications.
        </p>
        <div className="hero-cta">
          <a href="#projects" className="btn btn-primary">View Projects ↓</a>
          <a href="#contact" className="btn btn-outline">Get In Touch</a>
          <a href="https://github.com/harikarthick28" target="_blank" rel="noreferrer" className="btn btn-outline">⬡ GitHub</a>
          <button onClick={downloadResume} className="btn btn-download" id="downloadBtn">⬇ Download Resume</button>
        </div>
        <div className="hero-stats">
          <div className="stat"><span className="stat-num" data-target="3">0</span><span className="stat-label">Projects</span></div>
          <div className="stat"><span className="stat-num" data-target="2">0</span><span className="stat-label">Internships</span></div>
          <div className="stat"><span className="stat-num" data-target="4">0</span><span className="stat-label">Certifications</span></div>
          <div className="stat"><span className="stat-num" data-count-float="7.86">0</span><span className="stat-label">CGPA</span></div>
        </div>
      </div>
    </section>
  );
}
