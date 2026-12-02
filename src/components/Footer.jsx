export default function Footer({ siteName }) {
  return (
    <footer className="site-footer section-wrap">
      <a className="brand" href="/" aria-label={`${siteName} home`}>
        <span className="brand-mark">&lt;/&gt;</span><span>{siteName}</span>
      </a>
      <span>Designed &amp; built with care · © {new Date().getFullYear()}</span>
      <a className="footer-back-top" href="#top">BACK TO TOP ↑</a>
      <a className="footer-admin-link" href="/admin">ADMIN</a>
    </footer>
  )
}
