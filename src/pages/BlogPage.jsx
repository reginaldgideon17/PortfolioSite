import Blog from '../components/Blog.jsx'
import PageLayout from '../components/PageLayout.jsx'

export default function BlogPage({ content }) {
  return (
    <PageLayout siteName={content.siteName}>
      <Blog posts={content.blog} />
    </PageLayout>
  )
}
