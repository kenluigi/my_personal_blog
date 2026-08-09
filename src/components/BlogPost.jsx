import { Link, useParams } from "react-router-dom";
import { posts } from "../data/posts";
export default function BlogPost() {
  const { id } = useParams();
  const post = posts.find((p) => p.id === id);
  if (!post)
    return (
      <main className="post-page section-shell">
        <div className="empty-state">
          <span className="eyebrow">404 — BLOG</span>
          <h1>Oops! This post doesn't exist.</h1>
          <Link className="button primary" to="/">
            Back to Blog
          </Link>
        </div>
      </main>
    );
  const related = posts
    .filter((p) => p.id !== id && p.category === post.category)
    .slice(0, 2);
  return (
    <main className="post-page section-shell">
      <Link className="back-link" to="/">
        ← Back to Blog
      </Link>
      <article className="post">
        <div className="post-header">
          <span className="eyebrow">{post.category}</span>
          <h1>{post.title}</h1>
          <div className="post-meta">
            {post.date} · {post.readingTime}
          </div>
        </div>
        <img className="post-image" src={post.image} alt="" />
        <div className="post-content">
          {post.content.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </article>
      {related.length > 0 && (
        <section className="related">
          <h2>Related posts</h2>
          <div className="related-grid">
            {related.map((p) => (
              <Link to={`/blog/${p.id}`} key={p.id}>
                <strong>{p.title}</strong>
                <span>{p.readingTime}</span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
