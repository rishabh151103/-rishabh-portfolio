
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, GraduationCap, Cpu, Code2 } from "lucide-react";

function About() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className={`about-section ${visible ? "is-visible" : ""}`}
    >
      <div className="about-layout">

        {/* Left side stays visually open for the zoomed graph */}
        <div className="about-visual-space">
          <div className="about-visual-caption">
            <span className="about-caption-dot"></span>
            INPUT LAYER // DATA INGESTION
          </div>
        </div>

        {/* Text-based professional profile */}
        <article className="about-panel">

          <div className="about-kicker">
            <span>01</span>
            ABOUT ME
            <span className="about-kicker-line"></span>
            <span>INPUT INTERFACE</span>
          </div>

          <h2 className="about-title">
            Every intelligent system
            <span> starts with an input.</span>
          </h2>

          <p className="about-lead">
            I'm Rishabh Gaur, an Artificial Intelligence
            and Machine Learning engineering student
            at VIPS, affiliated with GGSIPU.
          </p>

          <p className="about-description">
            I'm interested in how raw data becomes useful
            information, how machine learning models
            identify patterns, and how intelligent
            applications are engineered to solve
            practical problems.
          </p>

          <p className="about-description">
            My current learning focus spans applied
            machine learning, deep learning, generative
            AI, LLM-based applications and backend
            engineering.
          </p>

          {/* Conceptual input signals */}
          <div className="about-inputs">
            <span className="about-small-label">
              INPUT SIGNALS
            </span>

            <div className="about-input-tags">
              <span>DATA</span>
              <span>FEATURES</span>
              <span>CONTEXT</span>
              <span>EXPERIMENTS</span>
            </div>
          </div>

          {/* Professional information */}
          <div className="about-facts">

            <div className="about-fact">
              <GraduationCap size={19} />

              <div>
                <span>EDUCATION</span>
                <strong>B.Tech — AI & ML</strong>
                <small>VIPS · GGSIPU</small>
              </div>
            </div>

            <div className="about-fact">
              <Cpu size={19} />

              <div>
                <span>ENGINEERING FOCUS</span>
                <strong>Applied AI Systems</strong>
                <small>ML · Deep Learning · GenAI</small>
              </div>
            </div>

            <div className="about-fact about-fact-full">
              <Code2 size={19} />

              <div>
                <span>BUILDING APPROACH</span>
                <strong>Learn. Build. Evaluate. Improve.</strong>
                <small>
                  Turning technical knowledge into practical implementations.
                </small>
              </div>
            </div>

          </div>

          <a href="#home" className="about-back-link">
            BACK TO OVERVIEW
            <ArrowUpRight size={15} />
          </a>

        </article>

      </div>

      <div className="about-footer">
        <span>01 / INPUT LAYER</span>
        <span>DATA ENTERS THE NETWORK HERE</span>
      </div>

    </section>
  );
}

export default About;
