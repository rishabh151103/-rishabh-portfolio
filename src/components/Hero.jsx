
function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-copy">

        <div className="hero-eyebrow">
          <span className="hero-status-dot"></span>
          <span>AI & MACHINE LEARNING PORTFOLIO</span>
          <span className="hero-eyebrow-line"></span>
          <span className="hero-year">2026 / 2027</span>
        </div>

        <p className="hero-intro-label">
          HELLO, I'M
        </p>

        <h1 className="hero-title">
          Rishabh <span>Gaur.</span>
        </h1>

        <div className="hero-designation">
          <h2>Aspiring Applied AI/ML Engineer</h2>
          <span className="designation-divider"></span>
          <p>Building intelligent systems.</p>
        </div>

        <p className="hero-description">
          I'm an AI & Machine Learning engineering student
          at VIPS (GGSIPU), focused on applied machine
          learning, generative AI and building practical
          software around intelligent systems.
        </p>

        <div className="hero-focus">
          <span className="focus-label">
            CURRENT FOCUS
          </span>

          <div className="focus-tags">
            <span>Machine Learning</span>
            <span>Generative AI</span>
            <span>AI Systems</span>
          </div>
        </div>

        <div className="hero-actions">

          <a
            href="#about"
            className="hero-button hero-button-primary"
          >
            Explore About Me
            <span>↓</span>
          </a>

          <a
            href="https://github.com/rishabh151103"
            target="_blank"
            rel="noreferrer"
            className="hero-button hero-button-secondary"
          >
            GitHub Profile
            <span>↗</span>
          </a>

        </div>

        <div className="hero-social-line">

          <a
            href="https://github.com/rishabh151103"
            target="_blank"
            rel="noreferrer"
          >
            GITHUB
          </a>

          <span>/</span>

          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noreferrer"
          >
            LINKEDIN
          </a>

          <span>/</span>

          <span>NOIDA, INDIA</span>

        </div>

      </div>

      <div className="hero-bottom">

        <div className="hero-bottom-left">
          <span className="bottom-line"></span>
          <span>NEURAL COMPUTATION</span>
          <span className="bottom-muted">
            FEED-FORWARD ARCHITECTURE
          </span>
        </div>

        <div className="hero-bottom-right">
          <span className="hero-live-dot"></span>
          <span>5 LAYERS</span>
          <span>/</span>
          <span>23 NEURONS</span>
          <span>/</span>
          <span>90 CONNECTIONS</span>
        </div>

      </div>

    </section>
  );
}

export default Hero;


