import PageLayout from '../components/PageLayout.jsx'
import Projects from '../components/Projects.jsx'
import Services from '../components/Services.jsx'

export default function WorkPage({ content }) {
  return (
    <PageLayout siteName={content.siteName}>
      <Services />
      <Projects projects={content.projects} />
    </PageLayout>
  )
}
