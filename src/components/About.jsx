import ArrowIcon from './ArrowIcon.jsx'

const strengths = [
  { icon: '✳', title: 'Built with care', description: 'Clean, considered implementation.' },
  { icon: '< />', title: 'Made for people', description: 'Clear and friendly user experiences.' },
  { icon: '↗', title: 'Ready for any screen', description: 'Responsive from mobile to desktop.' },
  { icon: '✦', title: 'Always learning', description: 'Curious about what the web can do.' },
]

export default function About() {
  return (
    <section className="about section-wrap section-pad" id="about">
      <div className="about-copy">
        <span className="section-kicker">A LITTLE ABOUT ME</span>
        <h2>I&apos;m passionate about<br />creating <span>digital solutions.</span></h2>
        <p>I&apos;m Reginald Gideon Sowah, the developer behind CodeWithGhost. I enjoy turning ideas into useful, clear, and engaging experiences on the web.</p>
        <p>I care about details, keep the people using the product in mind, and bring a thoughtful approach to every project.</p>
        <a className="button button-outline about-button" href="#contact">Let&apos;s work together <ArrowIcon diagonal /></a>
      </div>
      <div className="about-points">
        {strengths.map((strength) => (
          <article key={strength.title}>
            <span className="point-icon">{strength.icon}</span>
            <div><h3>{strength.title}</h3><p>{strength.description}</p></div>
          </article>
        ))}
      </div>
    </section>
  )
}
