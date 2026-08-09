import React from "react";
import profileImage from "../assets/Profile.jpg";

function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-shell">

        {/* Left side */}
        <div className="hero-copy">
          <div className="eyebrow">
            WELCOME TO MY LITTLE CORNER OF THE INTERNET
          </div>

          <h1>
            Hi!, I'm <span className="pink-text">KEN LUIGI</span>.
          </h1>

          <h2>College Student | Learner</h2>

          <p className="hero-description">
            I'm a college student who enjoys learning new things,
            exploring technology, listening to music, and documenting
            my experiences.
          </p>

          <div className="hero-actions">
            <a href="#about" className="button primary">
              About Me
            </a>

            <a href="#blog" className="button secondary">
              Read My Blog
            </a>
          </div>

          <div className="learning-badge">
            🚀 Currently learning: React.js
          </div>
        </div>

        {/* Right side */}
        <div className="hero-visual">
          <div className="hero-dot-grid"></div>

          <div className="avatar-frame">
            <img
              src={profileImage}
              alt="Profile"
              //yung naka corporate dapat
            />
          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;