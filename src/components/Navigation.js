import React, { useState } from 'react';

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleNav = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeNav = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav>
      <a className="nav-logo" href="#home">HK.</a>
      <ul className={`nav-links ${isMenuOpen ? 'open' : ''}`} id="navLinks">
        <li><a href="#skills" onClick={closeNav}>Skills</a></li>
        <li><a href="#experience" onClick={closeNav}>Experience</a></li>
        <li><a href="#projects" onClick={closeNav}>Projects</a></li>
        <li><a href="#education" onClick={closeNav}>Education</a></li>
        <li><a href="#certifications" onClick={closeNav}>Certs</a></li>
        <li><a href="#contact" onClick={closeNav}>Contact</a></li>
      </ul>
      <button className="hamburger" id="hamburger" onClick={toggleNav} aria-label="Menu">
        <span></span><span></span><span></span>
      </button>
    </nav>
  );
}
