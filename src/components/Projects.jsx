const projects = [
  {
    number: '01',
    name: 'Goodfolk',
    type: 'E-commerce concept',
    description: 'A warm, minimal storefront for thoughtfully made home goods.',
    theme: 'project-purple',
    preview: (
      <div className="shop-preview">
        <div className="preview-nav"><b>GOODFOLK</b><span>SHOP &nbsp; ABOUT &nbsp; BAG (0)</span></div>
        <div className="shop-content"><small>MADE FOR SLOWER DAYS</small><strong>Find your<br />everyday.</strong><span>Objects with a little more thought.</span><i className="shop-shape" /></div>
        <div className="preview-bottom"><span>THE EVERYDAY COLLECTION</span><span>01 — 06</span></div>
      </div>
    ),
  },
  {
    number: '02',
    name: 'Northstar',
    type: 'Productivity concept',
    description: 'A focused workspace for teams to bring their plans together.',
    theme: 'project-blue',
    preview: (
      <div className="board-preview">
        <div className="board-top"><span className="board-logo">northstar</span><span>Overview &nbsp; Projects &nbsp; Team</span><i>R</i></div>
        <div className="board-body"><aside><b>Workspace</b><i /><i /><i /><i /></aside><div className="board-main"><small>MONDAY, OCTOBER 14</small><strong>Your week,<br />in focus.</strong><div className="task-row"><span /><i /><b /></div><div className="task-row"><span /><i /><b /></div></div></div>
      </div>
    ),
  },
  {
    number: '03',
    name: 'Fieldnotes',
    type: 'Personal platform concept',
    description: 'A quiet corner of the internet for notes worth keeping.',
    theme: 'project-rose',
    preview: (
      <div className="notes-preview">
        <div className="notes-top"><b>fieldnotes.</b><span>INDEX&nbsp;&nbsp; ABOUT&nbsp;&nbsp; +</span></div>
        <div className="notes-paper"><small>NOTE NO. 014 — ON BEGINNINGS</small><strong>Start where<br />you are.</strong><i /><span>A thought on making things, one small step at a time.</span></div>
      </div>
    ),
  },
]

export default function Projects() {
  return (
    <section className="projects section-pad" id="projects">
      <div className="section-wrap">
        <div className="center-heading project-heading">
          <span className="section-kicker">FEATURED PROJECTS</span>
          <h2>A few ideas, brought to life.</h2>
          <p>Selected concept projects exploring useful, polished web experiences.</p>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className={`project-visual ${project.theme}`}>
                {project.preview}
                <span className="concept-label">CONCEPT PROJECT</span>
              </div>
              <div className="project-info">
                <div><span className="project-type">{project.type}</span><h3>{project.name}</h3><p>{project.description}</p></div>
                <span className="project-count">{project.number}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
