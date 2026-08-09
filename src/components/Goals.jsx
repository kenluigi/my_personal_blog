const short = [
  "🚀 Improve my skills",
  "💻 Build more projects",
  "🌐 Learn more about web development",
  "🗣 Improve my communication skills",
  "🎓 Successfully finish my studies",
];
const long = [
  "🎓 Graduate from college",
  "💼 Build a successful career",
  "💡 Work on meaningful technology projects",
  "📚 Continue learning new technologies",
  "🌱 Become a better version of myself",
];
const GoalCard = ({ title, items }) => (
  <article className="goal-card">
    <span className="eyebrow">{title}</span>
    <ul>
      {items.map((x) => (
        <li key={x}>{x}</li>
      ))}
    </ul>
  </article>
);
export default function Goals() {
  return (
    <section id="goals" className="section-shell section-block">
      <div className="section-heading">
        <span className="eyebrow">08 — GOALS</span>
        <h2>
          Where I want to go <span className="gradient-text">next</span>.
        </h2>
        <p>Where I want to go next.</p>
      </div>
      <div className="goals-grid">
        <GoalCard title="Short-Term Goals" items={short} />
        <GoalCard title="Long-Term Goals" items={long} />
      </div>
    </section>
  );
}
