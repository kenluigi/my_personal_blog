import profileImage from "../assets/Profile.jpg";

const facts = [
  "🎵 Music lover",
  "🌙 Loves looking at the moon",
  "📸 Enjoys photography",
  "💻 Interested in technology",
  "🎮 Enjoys gaming",
  "📚 Always learning something new",
];
export default function About() {
  return (
    <section id="about" className="section-shell section-block">
      <div className="section-heading">
        <span className="eyebrow">02 — ABOUT ME</span>
        <h2>
          A little bit about <span className="gradient-text">me</span>.
        </h2>
      </div>
      <div className="about-grid">
        <div className="about-photo">
          <img 
          src={profileImage} 
          alt="Profile" 
          className="about-image" />
        </div>
        <div>
          <p className="lead">
            I'm currently a college student studying Information Technology. I
            enjoy learning about computers, exploring new technologies,
            listening to music, and working on creative projects.
          </p>
          <p>
            I'm still learning and improving every day, and this website is a
            place where I can share a little bit about myself and my journey.
          </p>
          <div className="info-grid">
            {[
              ["Name", "Ken Luigi A. Dela Torre"],
              ["Age", "20"],
              ["Course", "Bachelor of Science in Information Technology"],
              ["School", "Infotech Development System Colleges Inc."],
              ["Location", "Ligao City, Albay, Philippines"],
              ["Status", "3rd Year College - Currently Studying"],
            ].map(([a, b]) => (
              <div className="info-card" key={a}>
                <small>{a}</small>
                <strong>{b}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>
      <h3 className="subheading">Fun Facts About Me</h3>
      <div className="facts-grid">
        {facts.map((f) => (
          <div className="fact-card" key={f}>
            {f}
          </div>
        ))}
      </div>
    </section>
  );
}
