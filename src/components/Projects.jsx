export default function Projects({ projects }) {
  return (
    <section className="projects section-pad" id="projects">
      <div className="section-wrap">
        <div className="center-heading project-heading">
          <span className="section-kicker">FEATURED PROJECTS</span>
          <h2>A few ideas, brought to life.</h2>
          <p>Selected projects exploring useful, polished web experiences.</p>
        </div>
        <div className="project-grid">
          {projects.map((project, index) => (
            <article className="project-card" key={project.id || project.name}>
              <div className={`project-visual project-art-${index % 3}`}>
                {project.imageUrl
                  ? <img className="project-cover-image" src={project.imageUrl} alt={`${project.name} project preview`} loading="lazy" />
                  : <span className="project-art-mark">{project.name.slice(0, 1).toUpperCase()}</span>}
                <span className="concept-label">{project.url ? 'GITHUB PROJECT' : 'FEATURED PROJECT'}</span>
              </div>
              <div className="project-info">
                <div>
                  <span className="project-type">{project.language || 'Featured project'}</span>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  {(project.topics ?? []).length > 0 && <div className="project-topics">{project.topics.slice(0, 4).map((topic) => <span key={topic}>{topic}</span>)}</div>}
                  <div className="project-links">
                    {project.url && <a href={project.url} target="_blank" rel="noreferrer">Source code ↗</a>}
                    {project.demoUrl && <a href={project.demoUrl} target="_blank" rel="noreferrer">Live demo ↗</a>}
                  </div>
                </div>
                <span className="project-count">{(index + 1).toString().padStart(2, '0')}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
