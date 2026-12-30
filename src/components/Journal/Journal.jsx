import "./Journal.scss";
import posts from "../../data/posts";

function Journal() {
  return (
    <section className="journal" id="journal">
      <h2 className="journal__title">Journal</h2>

      <p className="journal__subtitle">Notes from a curious mind.</p>

      <div className="journal__posts">{
        
        posts.map(post => (
          <article key={post.id} className="journal__post">
            <h3 className="journal__post-title">{post.title}</h3>
            <time className="journal__post-date" dateTime={post.date}>
              {post.date}
            </time>
            <p className="journal__post-description">{post.description}</p>
            <ul className="journal__post-tags">
              {post.tags.map(tag => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </article>
        ))
        
        }</div>
    </section>
  );
}

export default Journal;
