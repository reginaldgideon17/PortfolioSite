export default function Footer() {
  return (
    <footer className="site-footer section-wrap">
      <a className="brand" href="#home" aria-label="CodeWithGhost home">
        <span className="brand-mark">&lt;/&gt;</span><span>CodeWithGhost</span>
      </a>
      <span>Designed &amp; built with care · © {new Date().getFullYear()}</span>
      <a href="#home">BACK TO TOP ↑</a>
    </footer>
  )
}
