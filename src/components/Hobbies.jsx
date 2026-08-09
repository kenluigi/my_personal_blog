const hobbies = [
  [
   "🎵",
"Listening to Music",
"I enjoy listening to different kinds of music during my free time. Music helps me relax, focus, and enjoy my day. I also like listening to music while studying, traveling, or doing other activities."
],
[
"🎮",
"Gaming",
"I enjoy playing different kinds of games during my free time. Gaming is a fun way for me to relax and enjoy myself. I also like trying new games and learning how they work."
],
[
  "🌿",
  "Going Out to Unwind",
  "I enjoy going out to relax and take a break from my usual routine. I like spending time with my friends and family, visiting different places, and simply enjoying the moment. It helps me unwind, clear my mind, and make good memories together."
],
[
"🌙",
"Stargazing", 
"I enjoy looking at the moon and the night sky during my free time. I find it relaxing to look at the stars and observe the sky. It is a simple activity that helps me appreciate the beauty of nature."
],
[
"🎬",
"Watching Movies",
"I enjoy watching movies during my free time. Movies are a good way for me to relax and enjoy different kinds of stories. I also like discovering new movies and learning from the different characters and experiences shown in them."
],
[
"💻",
"Exploring Technology",
"I enjoy learning about new technology and discovering how different tools work. I like exploring apps, websites, software, and other useful technologies. It helps me learn new things and improve my knowledge about technology."
],
[
"🏐",
"Playing Volleyball",
"I enjoy playing volleyball during my free time. I like practicing my skills and learning how to play better. It is a fun activity that helps me stay active, improve my focus, and learn new techniques."
],
[
"🌐",
"Exploring the Internet",
"I enjoy exploring the internet and discovering new things. I like looking for useful information, tutorials, websites, and other interesting content. The internet helps me learn new topics and find information that can be useful for my studies."
  ],
];
export default function Hobbies() {
  return (
    <section id="hobbies" className="section-shell section-block">
      <div className="section-heading">
        <span className="eyebrow">05 — HOBBIES</span>
        <h2>
          Hobbies & <span className="gradient-text">Interests</span>
        </h2>
      </div>
      <div className="hobby-grid">
        {hobbies.map(([icon, title, text]) => (
          <article className="hobby-card" key={title}>
            <div className="icon-box">{icon}</div>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
