const tech = [
  "HTML",
  "CSS",
  "JavaScript",
  "React.js",
  "Java",
  "PHP",
  "MySQL",
  "Basic Database Design",
  "Basic UI/UX Design",
];
const personal = [
  "Communication",
  "Teamwork",
  "Problem Solving",
  "Time Management",
  "Creativity",
  "Adaptability",
];
export default function Skills() {
  return (
    <section id="skills" className="section-shell section-block">
      <div className="section-heading">
        <span className="eyebrow">04 — SKILLS</span>
        <h2>
          Things I'm <span className="gradient-text">learning</span>.
        </h2>
        <p>Things I'm currently learning and improving.</p>
      </div>
      <div className="skill-layout">
        <div>
          <h3>Technical Skills</h3>
          <div className="skill-grid">
            {tech.map((s, i) => (
              <div className="skill-card" key={s}>
                <span>{s}</span>
                <small>
                  {i < 3 ? "Learning" : i === 3 ? "Exploring" : "Developing"}
                </small>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h3>Personal Skills</h3>
          <div className="personal-list">
            {personal.map((s) => (
              <div key={s}>
                <span>{s}</span>
                <span>Growing</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
