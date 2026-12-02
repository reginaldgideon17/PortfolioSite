function formatDate(value) {
  const date = new Date(`${value}T00:00:00`)
  return Number.isNaN(date.getTime())
    ? ''
    : new Intl.DateTimeFormat('en', { dateStyle: 'medium' }).format(date)
}

export default function Blog({ posts }) {
  const publishedPosts = posts
    .filter((post) => post.published)
    .sort((first, second) => (second.datePublished ?? '').localeCompare(first.datePublished ?? ''))

  return (
    <section className="blog section-pad" id="blog">
      <div className="section-wrap">
        <div className="center-heading">
          <span className="section-kicker">NOTES &amp; IDEAS</span>
          <h2>Writing from the journey.</h2>
          <p>Thoughts on building for the web, learning, and making things that matter.</p>
        </div>
        {publishedPosts.length > 0 ? (
          <div className="blog-grid">
            {publishedPosts.map((post) => (
              <article className="blog-card" key={post.id}>
                {post.imageUrl && <img className="blog-cover-image" src={post.imageUrl} alt="" loading="lazy" />}
                <div className="blog-card-content">
                  <time className="blog-date" dateTime={post.datePublished}>{formatDate(post.datePublished)}</time>
                  <h3>{post.title}</h3>
                  {post.excerpt && <p className="blog-excerpt">{post.excerpt}</p>}
                  <p className="blog-body">{post.body}</p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="blog-empty">New writing coming soon.</p>
        )}
      </div>
    </section>
  )
}
