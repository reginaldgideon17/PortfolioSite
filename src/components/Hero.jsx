import ArrowIcon from './ArrowIcon.jsx'

const technologies = [
  { label: '5', name: 'HTML5', className: 'html-badge' },
  { label: '3', name: 'CSS3', className: 'css-badge' },
  { label: 'JS', name: 'JavaScript', className: 'js-badge' },
  { label: '⚛', name: 'React', className: 'react-badge' },
  { label: 'N', name: 'Node.js', className: 'node-badge' },
  { label: '◆', name: 'Git', className: 'git-badge' },
]

export default function Hero() {
  return (
    <section className="hero section-wrap" id="home">
      <div className="hero-copy">
        <span className="eyebrow">I&apos;M A SOFTWARE DEVELOPER</span>
        <h1>Hi, I&apos;m <span>Ghost</span><br /><span className="hero-headline-line">I build things for the web.</span></h1>
        <p>I create thoughtful digital experiences with modern web technologies — from a first idea to a website people love using.</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">View my work <ArrowIcon diagonal /></a>
          <a className="button button-outline" href="#contact">Get in touch</a>
        </div>
        <div className="tech-strip">
          <span className="micro-label">TOOLS I WORK WITH</span>
          <div className="tech-icons" aria-label="Technologies I work with">
            {technologies.map((technology) => (
              <span
                className={`tech-badge ${technology.className}`}
                key={technology.name}
                title={technology.name}
                aria-label={technology.name}
              >
                {technology.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="hero-art" role="img" aria-label="Illustration of a developer workspace with code">
        <div className="hero-glow" />
        <div className="hero-orbit orbit-a" />
        <div className="hero-orbit orbit-b" />
        <div className="code-float"><span><i /> Code</span><pre><b>const</b> developer = {'{'}<br />&nbsp; name: <em>&apos;Ghost&apos;</em>,<br />&nbsp; focus: <em>&apos;the web&apos;</em>,<br />&nbsp; builds: <em>&apos;good things&apos;</em><br />{'}'}</pre></div>
        <div className="terminal-float"><span><i /><i /><i /></span><b>&lt; / &gt;</b></div>
        <div className="screen">
          <div className="screen-top"><span /><span /><span /><small>codewithghost.dev</small><b>↗</b></div>
          <div className="screen-content">
            <div className="screen-copy"><small>DESIGN. CODE. CREATE.</small><strong>Making ideas<br />work online.</strong><i>Thoughtful websites for ambitious ideas.</i><b>SEE WHAT&apos;S POSSIBLE&nbsp; ↗</b></div>
            <div className="screen-sun" />
            <div className="screen-plant"><i /><b /><span /></div>
          </div>
          <div className="screen-base" />
        </div>
        <span className="art-caption">CURIOSITY IN / GOOD WORK OUT</span>
      </div>
    </section>
  )
}
