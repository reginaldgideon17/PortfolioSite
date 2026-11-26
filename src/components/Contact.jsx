import ArrowIcon from './ArrowIcon.jsx'
import SocialLinks from './SocialLinks.jsx'

function ContactForm() {
  function handleSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = formData.get('name')
    const email = formData.get('email')
    const message = formData.get('message')
    const subject = `Project enquiry from ${name}`
    const body = `Hi Reginald,\n\n${message}\n\nYou can reach me at ${email}.`

    window.location.href = `mailto:reginaldgideon17@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label htmlFor="name">Your name</label>
      <input id="name" name="name" autoComplete="name" placeholder="How should I address you?" required />
      <label htmlFor="email">Email address</label>
      <input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
      <label htmlFor="message">Tell me about your project</label>
      <textarea id="message" name="message" rows="3" placeholder="A few details about what you&apos;d like to build..." required />
      <button className="button button-primary" type="submit">Send a message <ArrowIcon diagonal /></button>
      <small>Opens your email app with your message ready to send.</small>
    </form>
  )
}

export default function Contact() {
  return (
    <section className="contact section-pad" id="contact">
      <div className="section-wrap contact-inner">
        <div className="contact-copy">
          <span className="section-kicker">LET&apos;S WORK TOGETHER</span>
          <h2>Have a project<br /><span>in mind?</span></h2>
          <p>I&apos;m always open to discussing new projects and opportunities. Tell me what you have in mind and let&apos;s make something great.</p>
          <a className="contact-email" href="mailto:reginaldgideon17@gmail.com"><span aria-hidden="true">✉</span> reginaldgideon17@gmail.com <ArrowIcon diagonal /></a>
          <SocialLinks />
        </div>
        <ContactForm />
      </div>
    </section>
  )
}
