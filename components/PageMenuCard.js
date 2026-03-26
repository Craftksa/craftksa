export default function PageMenuCard() {
  return (
    <div className="menu-card page-menu" id="pageMenuCard">
      <div className="menu-header">
        <div className="menu-header-left">
          <span className="menu-dot"></span>
          <span className="menu-title">Explore</span>
        </div>
        <button className="lang-toggle" id="pageMenuLangToggle">
          AR
        </button>
      </div>

      <div className="menu-links" id="pageMenuLinks">
        <a href="/">Home</a>
        <a href="/services">Services</a>
        <a href="/projects">Projects</a>
        <a href="/join-our-team">Join Our Team</a>
        <a href="/our-clients">Our Clients</a>
      </div>
    </div>
  );
}
