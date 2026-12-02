import Contact from '../components/Contact.jsx'
import PageLayout from '../components/PageLayout.jsx'

export default function ContactPage({ content }) {
  return (
    <PageLayout siteName={content.siteName}>
      <Contact email={content.contactEmail} />
    </PageLayout>
  )
}
