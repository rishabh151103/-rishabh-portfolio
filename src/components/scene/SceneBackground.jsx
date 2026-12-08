import { useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";

import NeuralNetwork from "./NeuralNetwork";

function SceneBackground() {
  const mouse = useRef({ x: 0, y: 0 });

  const sceneProgress = useRef({
    about: 0,
    skills: 0,
    projects: 0,
    contact: 0,
  });

  const [activeView, setActiveView] = useState("home");

  useEffect(() => {
    let animationFrame = null;

    const getProgress = (id) => {
      const section = document.getElementById(id);
      if (!section) return 0;

      const rect = section.getBoundingClientRect();

      const progress =
        (window.innerHeight - rect.top) / window.innerHeight;

      return Math.max(0, Math.min(1, progress));
    };

    const updateScene = () => {
      const about = getProgress("about");
      const skills = getProgress("skills");
      const projects = getProgress("projects");
      const contact = getProgress("contact");

      sceneProgress.current.about = about;
      sceneProgress.current.skills = skills;
      sceneProgress.current.projects = projects;
      sceneProgress.current.contact = contact;

      let nextView = "home";

      if (contact > 0.005) {
        nextView = "contact";
      } else if (projects > 0.005) {
        nextView = "projects";
      } else if (skills > 0.005) {
        nextView = "skills";
      } else if (about > 0.005) {
        nextView = "about";
      }

      setActiveView((previous) =>
        previous === nextView ? previous : nextView
      );
    };

    const handleScroll = () => {
      if (animationFrame !== null) return;

      animationFrame = requestAnimationFrame(() => {
        updateScene();
        animationFrame = null;
      });
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    updateScene();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);

      if (animationFrame !== null) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, []);

  // Mouse parallax.
  useEffect(() => {
    const handlePointerMove = (event) => {
      mouse.current.x =
        (event.clientX / window.innerWidth) * 2 - 1;

      mouse.current.y =
        -(event.clientY / window.innerHeight) * 2 + 1;
    };

    const resetPointer = () => {
      mouse.current.x = 0;
      mouse.current.y = 0;
    };

    window.addEventListener(
      "pointermove",
      handlePointerMove,
      { passive: true }
    );

    window.addEventListener("blur", resetPointer);

    return () => {
      window.removeEventListener(
        "pointermove",
        handlePointerMove
      );

      window.removeEventListener("blur", resetPointer);
    };
  }, []);

  return (
    <div
      className="scene-background"
      data-view={activeView}
      aria-hidden="true"
    >
      <div className="scene-atmosphere" />

      <Canvas
        camera={{
          position: [0, 0, 13],
          fov: 40,
          near: 0.1,
          far: 100,
        }}
        dpr={[1, 1.5]}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
        }}
        frameloop="always"
      >
        <NeuralNetwork
          mouse={mouse}
          sceneProgress={sceneProgress}
        />
      </Canvas>

      <div className="scene-grid" />

      {/* Layer identification */}
      <div className="scene-label scene-label-input">
        <span>01</span>
        INPUT LAYER
      </div>

      <div className="scene-label scene-label-hidden">
        <span>02 — 03</span>
        {activeView === "skills" ? "SKILLS LAYERS" : "HIDDEN LAYERS"}
      </div>

      <div className="scene-label scene-label-projects">
        <span>04</span>
        PROJECT LAYER
      </div>

      <div className="scene-label scene-label-output">
        <span>05</span>
        {activeView === "contact" ? "CONTACT OUTPUT" : "OUTPUT LAYER"}
      </div>

      {/* About readout */}
      <div className="scene-focus-readout">
        <span className="readout-status" />
        <strong>INPUT LAYER / MAGNIFIED VIEW</strong>
        <span>DATA → FEATURES → FIRST HIDDEN LAYER</span>
      </div>

      {/* Skills readout */}
      <div className="scene-skills-readout">
        <span className="readout-status" />
        <strong>HIDDEN LAYERS / SKILL ARCHITECTURE</strong>
        <span>CORE ML → APPLIED AI ENGINEERING</span>
      </div>

      {/* Projects readout */}
      <div className="scene-projects-readout">
        <span className="readout-status" />
        <strong>PROJECT LAYER / ENGINEERING OUTPUT</strong>
        <span>MODEL → APPLICATION → REAL-WORLD USE</span>
      </div>

      {/* Home and output readout */}
      <div className="scene-readout">
        <span className="readout-status" />
        {activeView === "contact"
          ? "OUTPUT LAYER / CONTACT CHANNELS ACTIVE"
          : "FORWARD PROPAGATION"}
        <span>/</span>
        {activeView === "contact"
          ? "EMAIL · LINKEDIN · GITHUB"
          : "SIGNAL FLOW ACTIVE"}
      </div>

      <div className="scene-vignette" />
    </div>
  );
}

export default SceneBackground;



