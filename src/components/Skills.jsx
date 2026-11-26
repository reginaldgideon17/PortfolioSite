const skills = [
  { name: 'HTML5', icon: '5' },
  { name: 'CSS3', icon: '3' },
  { name: 'JavaScript', icon: 'JS' },
  { name: 'React', icon: '⚛' },
  { name: 'Vite', icon: 'V' },
  { name: 'Node.js', icon: 'N' },
  { name: 'Git', icon: '◆' },
  { name: 'Responsive design', icon: '↔' },
]

export default function Skills() {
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
            <div className="skill-item" key={skill.name}>
              <span className={`skill-icon skill-icon-${index}`}>{skill.icon}</span>
              <span>{skill.name}</span>
              <span className="skill-arrow" aria-hidden="true">↗</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
