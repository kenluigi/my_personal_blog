import { Link } from "react-router-dom";
import { posts } from "../data/posts";
export default function Blog() {
  return (
    <section id="blog" className="section-shell section-block">
      <div className="section-heading">
        <span className="eyebrow">07 — BLOG</span>
        <h2>
          From My <span className="gradient-text">Blog</span>
        </h2>
        <p>Random thoughts, experiences, lessons, and things I've learned.</p>
      </div>
      <div className="blog-grid">
        {posts.map((post) => (
          <article className="blog-card" key={post.id}>
            <img src={post.image} alt="" />
            <div className="blog-card-body">
              <div className="meta">
                <span>{post.category}</span>
                <span>{post.date}</span>
              </div>
              <h3>{post.title}</h3>
              <p>{post.description}</p>
              <div className="blog-bottom">
                <small>{post.readingTime}</small>
                <Link to={`/blog/${post.id}`}>Read More →</Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
