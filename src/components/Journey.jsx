const moments = [
[
"First Time Learning Programming",
"My first experience with programming was not easy because I was still trying to understand how code works. At first, I found it confusing and made many mistakes while writing simple programs. With regular practice and the help of AI, I was able to understand some programming concepts more easily. I used AI to explain errors, give examples, and help me understand parts of the code that I found difficult. This taught me that programming takes time, patience, practice, and a willingness to learn."
],
[
"My First Website",
"Creating my first website was an exciting experience for me. At first, I only knew a few basic things about HTML, CSS, and web development. I slowly learned how to create pages, add designs, and organize different parts of a website. I also used AI as a learning tool when I needed help with code, ideas, or fixing errors. Seeing my own website work for the first time made me feel proud and motivated me to continue learning more about web development."
],
[
"School Projects",
"School projects gave me the chance to apply what I learned in class. Some projects were difficult, especially when I encountered errors that I did not know how to fix. With the help of AI, I was able to understand some errors and find possible ways to solve them. I learned that AI can be useful for explaining concepts, giving suggestions, and helping me learn, but I still need to understand the code and do the work myself. These projects helped me improve my problem-solving skills, patience, and confidence."
],
[
"Group Projects",
"Working on group projects with my classmates taught me the importance of communication and cooperation. Everyone has different ideas, skills, and ways of doing things, so we had to learn how to work together. We sometimes used AI to help us understand ideas, organize our work, or find possible solutions to problems. However, we still discussed the work as a group and made our own decisions. These experiences helped me become more comfortable working with other people and using technology as a learning tool."
],
];

const lessons = [
  "Mistakes are part of learning.",
  "Asking questions is okay.",
  "Practice matters.",
  "Programming takes patience.",
  "Teamwork can make difficult projects easier.",
  "Learning never really stops.",
];
export default function Journey() {
  return (
    <section id="journey" className="section-shell section-block">
      <div className="section-heading">
        <span className="eyebrow">06 — JOURNEY</span>
        <h2>
          My <span className="gradient-text">Journey</span>
        </h2>
      </div>
      <div className="journey-grid">
        <div>
          {moments.map(([a, b], i) => (
            <article className="journey-item" key={a}>
              <span>0{i + 1}</span>
              <div>
                <h3>{a}</h3>
                <p>{b}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="lessons-card">
          <span className="eyebrow">THINGS I'VE LEARNED</span>
          <ul>
            {lessons.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
