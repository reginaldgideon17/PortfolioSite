import Footer from './Footer.jsx'
import Header from './Header.jsx'

export default function PageLayout({ siteName, children }) {
  return (
    <>
      <Header siteName={siteName} />
      <main id="top">{children}</main>
      <Footer siteName={siteName} />
    </>
  )
}
