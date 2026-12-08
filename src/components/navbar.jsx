
function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">

        <a href="#home" className="navbar-logo">
          RG<span>.</span>
        </a>

        <nav className="navbar-center">

          <a href="#home" className="nav-section-link">
            HOME
          </a>

          <a href="#about" className="nav-section-link">
            ABOUT
          </a>

          <a href="#skills" className="nav-section-link">
            SKILLS
          </a>

          <span className="navbar-indicator"></span>

          <span>AI / MACHINE LEARNING</span>

        </nav>

        <div className="navbar-right">

          <a
            href="https://github.com/rishabh151103"
            target="_blank"
            rel="noreferrer"
          >
            GITHUB <span>↗</span>
          </a>

          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noreferrer"
          >
            LINKEDIN <span>↗</span>
          </a>

        </div>

      </div>
    </header>
  );
}

export default Navbar;



