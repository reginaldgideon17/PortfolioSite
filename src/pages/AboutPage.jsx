import About from '../components/About.jsx'
import PageLayout from '../components/PageLayout.jsx'
import Skills from '../components/Skills.jsx'

export default function AboutPage({ content }) {
  return (
    <PageLayout siteName={content.siteName}>
      <About content={content} />
      <Skills skills={content.skills} />
    </PageLayout>
  )
}
