import React, { useEffect } from 'react';

export default function Cursor() {
  useEffect(() => {
    const dot = document.getElementById('cursor-dot');
    const ring = document.getElementById('cursor-ring');
    let mx = 0, my = 0, rx = 0, ry = 0;

    const handleMouseMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (dot) {
        dot.style.left = mx + 'px';
        dot.style.top = my + 'px';
      }
      spawnTrail(mx, my);
    };

    document.addEventListener('mousemove', handleMouseMove);

    let animationId;
    function followRing() {
      rx += (mx - rx) * 0.13;
      ry += (my - ry) * 0.13;
      if (ring) {
        ring.style.left = rx + 'px';
        ring.style.top = ry + 'px';
      }
      animationId = requestAnimationFrame(followRing);
    }
    followRing();

    // Hover effect
    document.querySelectorAll('a, button, .project-card, .skill-card, .cert-card, .edu-card').forEach(el => {
      el.addEventListener('mouseenter', () => document.body.classList.add('hovering'));
      el.addEventListener('mouseleave', () => document.body.classList.remove('hovering'));
    });

    // Click burst
    const handleClick = (e) => {
      const b = document.createElement('div');
      b.className = 'click-burst';
      b.style.left = e.clientX + 'px';
      b.style.top = e.clientY + 'px';
      document.body.appendChild(b);
      setTimeout(() => b.remove(), 600);
    };
    document.addEventListener('click', handleClick);

    // Trail
    const TRAIL_LEN = 10;
    const trailPool = [];
    for (let i = 0; i < TRAIL_LEN; i++) {
      const t = document.createElement('div');
      t.className = 'trail';
      t.style.opacity = (1 - i / TRAIL_LEN) * 0.4;
      t.style.width = t.style.height = (6 - i * 0.4) + 'px';
      document.body.appendChild(t);
      trailPool.push({ el: t, x: 0, y: 0 });
    }
    const trailHistory = [];

    function spawnTrail(x, y) {
      trailHistory.unshift({ x, y });
      if (trailHistory.length > TRAIL_LEN) trailHistory.pop();
      trailPool.forEach((t, i) => {
        const pos = trailHistory[i] || { x, y };
        t.el.style.left = pos.x + 'px';
        t.el.style.top = pos.y + 'px';
      });
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('click', handleClick);
      cancelAnimationFrame(animationId);
      trailPool.forEach(t => t.el.remove());
    };
  }, []);

  return (
    <>
      <div id="cursor-dot"></div>
      <div id="cursor-ring"></div>
    </>
  );
}
