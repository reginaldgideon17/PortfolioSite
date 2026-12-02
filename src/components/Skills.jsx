export default function Skills({ skills }) {
  return (
    <section className="skills section-pad" id="skills">
      <div className="section-wrap">
        <div className="center-heading">
          <span className="section-kicker">MY SKILLS</span>
          <h2>Tools I use to make things.</h2>
          <p>A practical toolkit for building and shipping on the web.</p>
        </div>
        <div className="skills-grid">
          {skills.map((skill, index) => (
          <div className="skill-item" key={skill}>
            <span className={`skill-icon skill-icon-${index}`}>{skill.slice(0, 2).toUpperCase()}</span>
            <span>{skill}</span>
              <span className="skill-arrow" aria-hidden="true">↗</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
