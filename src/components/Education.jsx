const education = [
  [
    "Elementary",
    "Tapel Elementary School",
    "2011 - 2017",
    "My elementary years were the beginning of my journey as a student. During this time, I learned the basic lessons in reading, writing, mathematics, science, and other subjects. I also learned how to communicate and work with other people. I made my first friends, joined different school activities, and learned how to be responsible with my studies and schoolwork. These years helped me build the basic knowledge and good habits that I still use today.",
  ],
  [
    "Junior High School",
    "Maramba National High School",
    "2017 - 2021",
    "My junior high school years were a time of learning and discovering new things. I experienced more challenging subjects and learned how to manage my time and responsibilities as a student. I also met many new friends and made memories that I will always remember. During this stage, I started to become more interested in computers and technology. I became curious about how computers, websites, and other technologies work, which slowly influenced my interests and goals.",
  ],
  [
    "Senior High School",
    "Maramba National High School",
    "2021 - 2023",
    "My senior high school years were an important part of my education because I started thinking more about my future. I learned different skills that helped me become more confident and responsible. I also had the chance to work on school activities, projects, and assignments that improved my ability to solve problems and work with others. During this time, I became more interested in technology and started thinking about pursuing a career related to Information Technology. My experiences in senior high school helped me prepare for the challenges of college.",
  ],
  [
    "College",
    "Infotech Development System Colleges Inc.",
    "3rd Year College • Currently Studying",
    "I am currently a third-year college student studying Information Technology. College has given me the opportunity to learn more about programming, web development, databases, computer systems, and other areas of technology. I have worked on different activities and projects that helped me understand how the things I learn can be applied in real situations. I am still learning and improving my skills, especially in programming and web development. My goal is to continue gaining knowledge and experience so I can become a skilled IT professional in the future.",
  ],
];
export default function Education() {
  return (
    <section id="education" className="section-shell section-block">
      <div className="section-heading">
        <span className="eyebrow">03 — EDUCATION</span>
        <h2>
          My <span className="gradient-text">Education</span>
        </h2>
      </div>
      <div className="timeline">
        {education.map((e, i) => (
          <article
            className={`timeline-item ${i === 3 ? "current" : ""}`}
            key={e[0]}
          >
            <div className="timeline-dot"></div>
            <div className="timeline-card">
              <span className="timeline-label">{e[0]}</span>
              <h3>{e[1]}</h3>
              <p className="muted">{e[2]}</p>
              <p>{e[3]}</p>
              {i === 2 && (
                <p className="muted">Strand: Computer System Servicing</p>
              )}
              {i === 3 && (
                <p className="muted">
                  Course: Bachelor of Science in Information Technology
                </p>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
