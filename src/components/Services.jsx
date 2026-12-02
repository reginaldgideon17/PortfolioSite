import ArrowIcon from './ArrowIcon.jsx'

const services = [
  {
    number: '01',
    title: 'Web development',
    description: 'Responsive, easy-to-use websites and web apps built around your goals.',
  },
  {
    number: '02',
    title: 'Interface development',
    description: 'Clean, accessible interfaces that feel considered on every screen.',
  },
  {
    number: '03',
    title: 'Website improvements',
    description: 'A practical refresh for your existing site, from layout to performance.',
  },
]

export default function Services() {
  return (
    <section className="services section-wrap section-pad" id="services">
      <div className="section-intro">
        <div><span className="section-kicker">HOW I CAN HELP</span><h2>From idea to <span>online.</span></h2></div>
        <p>Need a reliable developer for your next project? Here are a few ways we can work together.</p>
      </div>
      <div className="service-grid">
        {services.map((service) => (
          <article className="service-card" key={service.number}>
            <span className="service-number">{service.number}</span>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <a href="/contact/#contact" aria-label={`Ask about ${service.title}`}><ArrowIcon diagonal /></a>
          </article>
        ))}
      </div>
    </section>
  )
}
