import Hero from '../components/Hero.jsx'
import PageLayout from '../components/PageLayout.jsx'

export default function HomePage({ content }) {
  return (
    <PageLayout siteName={content.siteName}>
      <Hero content={content} />
    </PageLayout>
  )
}
