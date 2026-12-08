import { useEffect, useMemo, useRef } from "react";
import { Html } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

// ========================================
// FIVE-LAYER NETWORK ARCHITECTURE
// ========================================

const LAYERS = [
  { x: -4.5, count: 5 },
  { x: -2.25, count: 5 },
  { x: 0, count: 7 },
  { x: 2.25, count: 3 },
  { x: 4.5, count: 3 },
];

const COLORS = [
  "#53DFFF",
  "#52D6F4",
  "#927DFF",
  "#AA91FF",
  "#75E8BD",
];

const NODE_LABELS = [
  ["PROFILE", "EDUCATION", "INTERESTS", "APPROACH", "BACKGROUND"],
  ["PYTHON", "DATA SCIENCE", "MACHINE LEARNING", "DEEP LEARNING", "PYTORCH"],
  [
    "LLM ENGINEERING",
    "RAG",
    "LANGGRAPH",
    "FASTAPI",
    "POSTGRESQL",
    "SQLALCHEMY",
    "OLLAMA",
  ],
  ["SMART TRAFFIC EYE", "WINE QUALITY PREDICTOR", "BIZSCOPEAI"],
  ["EMAIL", "GITHUB", "LINKEDIN"],
];

// ========================================
// GEOMETRY HELPER
// ========================================

function makeGeometry(positions, colors) {
  const geometry = new THREE.BufferGeometry();

  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(positions, 3)
  );

  geometry.setAttribute(
    "color",
    new THREE.Float32BufferAttribute(colors, 3)
  );

  return geometry;
}

// ========================================
// NETWORK GENERATION
// ========================================

function createNetwork() {
  const nodes = [];
  const edges = [];
  const offsets = [];

  let total = 0;

  // Generate all 23 neurons
  LAYERS.forEach((layer, layerIndex) => {
    offsets.push(total);

    for (let i = 0; i < layer.count; i++) {
      const centered = i - (layer.count - 1) / 2;

      const depth =
        Math.sin(layerIndex * 2.17 + i * 1.73) * 1.1 +
        Math.cos(i * 2.4 + layerIndex) * 0.35;

      nodes.push({
        id: `${layerIndex}-${i}`,
        layer: layerIndex,
        label: NODE_LABELS[layerIndex][i],

        position: [
          layer.x,
          centered * 0.82,
          depth,
        ],

        color: COLORS[layerIndex],
        radius: 0.085,
      });
    }

    total += layer.count;
  });

  // Connect every adjacent layer
  for (let layerIndex = 0; layerIndex < LAYERS.length - 1; layerIndex++) {
    const currentLayer = LAYERS[layerIndex];
    const nextLayer = LAYERS[layerIndex + 1];

    for (let i = 0; i < currentLayer.count; i++) {
      for (let j = 0; j < nextLayer.count; j++) {
        const from = offsets[layerIndex] + i;
        const to = offsets[layerIndex + 1] + j;

        const raw =
          Math.sin(
            (from + 1) * 12.9898 +
            (to + 1) * 78.233 +
            layerIndex * 37.719
          ) * 43758.5453;

        const phase = raw - Math.floor(raw);

        edges.push({
          from,
          to,
          layer: layerIndex,
          phase,
          weight: 0.2 + phase * 0.8,

          highlightAbout: false,
          highlightSkills: false,
          highlightProjects: false,
          highlightContact: false,
        });
      }
    }
  }

  // ========================================
  // ABOUT: INPUT CONNECTIONS
  // ========================================

  for (let i = 0; i < LAYERS[0].count; i++) {
    const outgoing = edges
      .filter(
        (edge) =>
          edge.layer === 0 &&
          edge.from === offsets[0] + i
      )
      .sort((a, b) => b.weight - a.weight);

    outgoing.slice(0, 2).forEach((edge) => {
      edge.highlightAbout = true;
    });
  }

  // ========================================
  // SKILLS: LAYERS 02 AND 03
  // ========================================

  for (let i = 0; i < LAYERS[1].count; i++) {
    const outgoing = edges
      .filter(
        (edge) =>
          edge.layer === 1 &&
          edge.from === offsets[1] + i
      )
      .sort((a, b) => b.weight - a.weight);

    outgoing.slice(0, 2).forEach((edge) => {
      edge.highlightSkills = true;
    });
  }

  for (let i = 0; i < LAYERS[2].count; i++) {
    const outgoing = edges
      .filter(
        (edge) =>
          edge.layer === 2 &&
          edge.from === offsets[2] + i
      )
      .sort((a, b) => b.weight - a.weight);

    outgoing.slice(0, 1).forEach((edge) => {
      edge.highlightSkills = true;
    });
  }

  // ========================================
  // PROJECTS: LAYER 04 CONNECTIONS
  // ========================================

  for (let i = 0; i < LAYERS[3].count; i++) {
    const targetIndex = offsets[3] + i;

    const incoming = edges
      .filter(
        (edge) =>
          edge.layer === 2 &&
          edge.to === targetIndex
      )
      .sort((a, b) => b.weight - a.weight);

    incoming.slice(0, 4).forEach((edge) => {
      edge.highlightProjects = true;
    });
  }

  // ========================================
  // CONTACT: LAYER 05 CONNECTIONS
  // ========================================

  for (let i = 0; i < LAYERS[4].count; i++) {
    const targetIndex = offsets[4] + i;

    edges
      .filter(
        (edge) =>
          edge.layer === 3 &&
          edge.to === targetIndex
      )
      .forEach((edge) => {
        edge.highlightContact = true;
      });
  }

  // ========================================
  // BUILD CONNECTION GEOMETRIES
  // ========================================

  const connectionGeometries = [];

  for (let layer = 0; layer < 4; layer++) {
    const basePositions = [];
    const baseColors = [];

    const aboutPositions = [];
    const aboutColors = [];

    const skillsPositions = [];
    const skillsColors = [];

    const projectPositions = [];
    const projectColors = [];

    const contactPositions = [];
    const contactColors = [];

    edges
      .filter((edge) => edge.layer === layer)
      .forEach((edge) => {
        const source = nodes[edge.from];
        const target = nodes[edge.to];

        const colorA = new THREE.Color(COLORS[layer]);
        const colorB = new THREE.Color(COLORS[layer + 1]);

        const brightness = 0.22 + edge.weight * 0.65;

        colorA.multiplyScalar(brightness);
        colorB.multiplyScalar(brightness);

        const positions = [
          ...source.position,
          ...target.position,
        ];

        const colors = [
          colorA.r, colorA.g, colorA.b,
          colorB.r, colorB.g, colorB.b,
        ];

        basePositions.push(...positions);
        baseColors.push(...colors);

        if (edge.highlightAbout) {
          const highlight = new THREE.Color("#A5F2FF");

          aboutPositions.push(...positions);
          aboutColors.push(
            highlight.r, highlight.g, highlight.b,
            highlight.r, highlight.g, highlight.b
          );
        }

        if (edge.highlightSkills) {
          const highlight = new THREE.Color("#BDAAFF");

          skillsPositions.push(...positions);
          skillsColors.push(
            highlight.r, highlight.g, highlight.b,
            highlight.r, highlight.g, highlight.b
          );
        }

        if (edge.highlightProjects) {
          const highlight = new THREE.Color("#D7C9FF");

          projectPositions.push(...positions);
          projectColors.push(
            highlight.r, highlight.g, highlight.b,
            highlight.r, highlight.g, highlight.b
          );
        }

        if (edge.highlightContact) {
          const highlight = new THREE.Color("#B8FFE0");

          contactPositions.push(...positions);
          contactColors.push(
            highlight.r, highlight.g, highlight.b,
            highlight.r, highlight.g, highlight.b
          );
        }
      });

    connectionGeometries.push({
      base: makeGeometry(basePositions, baseColors),
      about: makeGeometry(aboutPositions, aboutColors),
      skills: makeGeometry(skillsPositions, skillsColors),
      projects: makeGeometry(projectPositions, projectColors),
      contact: makeGeometry(contactPositions, contactColors),
    });
  }

  // ========================================
  // SIGNAL PARTICLE GEOMETRY
  // ========================================

  const signalPositions = new Float32Array(edges.length * 3);
  signalPositions.fill(-100);

  const signalColors = [];

  edges.forEach(() => {
    const color = new THREE.Color("#E8FBFF");

    signalColors.push(
      color.r,
      color.g,
      color.b
    );
  });

  const signalGeometry = new THREE.BufferGeometry();

  const signalAttribute = new THREE.BufferAttribute(
    signalPositions,
    3
  );

  signalAttribute.setUsage(THREE.DynamicDrawUsage);

  signalGeometry.setAttribute(
    "position",
    signalAttribute
  );

  signalGeometry.setAttribute(
    "color",
    new THREE.Float32BufferAttribute(signalColors, 3)
  );

  return {
    nodes,
    edges,
    connectionGeometries,
    signalGeometry,
  };
}

// ========================================
// INPUT NODE LABEL
// ========================================

function InputNodeLabel({ index, focusRef }) {
  const labelRef = useRef(null);

  useFrame(() => {
    if (!labelRef.current) return;

    const opacity = THREE.MathUtils.smoothstep(
      focusRef.current,
      0.15,
      0.6
    );

    labelRef.current.style.opacity = String(opacity);
  });

  return (
    <Html
      position={[-0.55, 0, 0]}
      distanceFactor={7}
      style={{ pointerEvents: "none" }}
    >
      <div
        ref={labelRef}
        className="neuron-input-tag"
      >
        INPUT {String(index + 1).padStart(2, "0")}
      </div>
    </Html>
  );
}

// ========================================
// OUTPUT NODE LABEL
// ========================================

function OutputNodeLabel({ label, focusRef }) {
  const labelRef = useRef(null);

  useFrame(() => {
    if (!labelRef.current) return;

    const opacity = THREE.MathUtils.smoothstep(
      focusRef.current,
      0.12,
      0.58
    );

    labelRef.current.style.opacity = String(opacity);
  });

  return (
    <Html
      position={[0.34, 0, 0]}
      distanceFactor={7}
      style={{ pointerEvents: "none" }}
    >
      <div
        ref={labelRef}
        style={{
          color: "#B8FFE0",
          fontFamily: "monospace",
          fontSize: "10px",
          fontWeight: 700,
          letterSpacing: "1.5px",
          whiteSpace: "nowrap",
          textShadow: "0 0 12px rgba(117,232,189,0.65)",
        }}
      >
        {label}
      </div>
    </Html>
  );
}

// ========================================
// MAIN NEURAL NETWORK
// ========================================

function NeuralNetwork({ mouse, sceneProgress }) {
  const groupRef = useRef(null);

  const nodeGroupRefs = useRef([]);
  const nodeMaterialRefs = useRef([]);
  const glowMaterialRefs = useRef([]);
  const glowMeshRefs = useRef([]);

  const ringMaterialRefs = useRef([]);
  const ringMeshRefs = useRef([]);

  const baseMaterialRefs = useRef([]);
  const aboutMaterialRefs = useRef([]);
  const skillsMaterialRefs = useRef([]);
  const projectMaterialRefs = useRef([]);
  const contactMaterialRefs = useRef([]);

  const signalMaterialRef = useRef(null);

  // Smooth scroll progress values
  const aboutZoomRef = useRef(0);
  const skillsZoomRef = useRef(0);
  const projectZoomRef = useRef(0);
  const contactZoomRef = useRef(0);

  const aboutFocusRef = useRef(0);
  const contactFocusRef = useRef(0);

  // Camera positions
  const homeCamera = useRef(
    new THREE.Vector3(0, 0, 13)
  );

  const aboutCamera = useRef(new THREE.Vector3());
  const skillsCamera = useRef(new THREE.Vector3());
  const projectCamera = useRef(new THREE.Vector3());
  const contactCamera = useRef(new THREE.Vector3());

  const cameraGoal = useRef(new THREE.Vector3());

  const homeLook = useRef(
    new THREE.Vector3(0, 0, 0)
  );

  const aboutLook = useRef(new THREE.Vector3());
  const skillsLook = useRef(new THREE.Vector3());
  const projectLook = useRef(new THREE.Vector3());
  const contactLook = useRef(new THREE.Vector3());

  const lookGoal = useRef(new THREE.Vector3());

  const network = useMemo(
    () => createNetwork(),
    []
  );

  // ========================================
  // CLEAN UP GPU RESOURCES
  // ========================================

  useEffect(() => {
    return () => {
      network.connectionGeometries.forEach((set) => {
        set.base.dispose();
        set.about.dispose();
        set.skills.dispose();
        set.projects.dispose();
        set.contact.dispose();
      });

      network.signalGeometry.dispose();
    };
  }, [network]);

  // ========================================
  // ANIMATION LOOP
  // ========================================

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    const time = state.clock.elapsedTime;
    const width = state.size.width;

    // --------------------------------------
    // 1. RESPONSIVE NETWORK POSITION
    // --------------------------------------

    const targetX =
      width > 1400 ? 1.85 :
      width > 900 ? 1.15 :
      0.2;

    const targetScale =
      width > 1400 ? 1 :
      width > 900 ? 0.82 :
      0.46;

    groupRef.current.position.x = THREE.MathUtils.damp(
      groupRef.current.position.x,
      targetX,
      2,
      delta
    );

    const nextScale = THREE.MathUtils.damp(
      groupRef.current.scale.x,
      targetScale,
      2,
      delta
    );

    groupRef.current.scale.setScalar(nextScale);

    // --------------------------------------
    // 2. READ SCROLL PROGRESS
    // --------------------------------------

    const progress = sceneProgress?.current ?? {};

    const aboutTarget = THREE.MathUtils.smoothstep(
      THREE.MathUtils.clamp(progress.about ?? 0, 0, 1),
      0.04,
      0.90
    );

    const skillsTarget = THREE.MathUtils.smoothstep(
      THREE.MathUtils.clamp(progress.skills ?? 0, 0, 1),
      0.04,
      0.90
    );

    const projectTarget = THREE.MathUtils.smoothstep(
      THREE.MathUtils.clamp(progress.projects ?? 0, 0, 1),
      0.04,
      0.90
    );

    const contactTarget = THREE.MathUtils.smoothstep(
      THREE.MathUtils.clamp(progress.contact ?? 0, 0, 1),
      0.04,
      0.78
    );

    aboutZoomRef.current = THREE.MathUtils.damp(
      aboutZoomRef.current,
      aboutTarget,
      2.8,
      delta
    );

    skillsZoomRef.current = THREE.MathUtils.damp(
      skillsZoomRef.current,
      skillsTarget,
      2.8,
      delta
    );

    projectZoomRef.current = THREE.MathUtils.damp(
      projectZoomRef.current,
      projectTarget,
      2.8,
      delta
    );

    contactZoomRef.current = THREE.MathUtils.damp(
      contactZoomRef.current,
      contactTarget,
      3.5,
      delta
    );

    const aboutZoom = aboutZoomRef.current;
    const skillsZoom = skillsZoomRef.current;
    const projectZoom = projectZoomRef.current;
    const contactZoom = contactZoomRef.current;

    // Each section receives its own focus weight.
    // Previous layers fade as the next section takes focus.

    const aboutFocus = aboutZoom * (1 - skillsZoom);
    const skillsFocus = skillsZoom * (1 - projectZoom);
    const projectFocus = projectZoom * (1 - contactZoom);
    const contactFocus = contactZoom;

    aboutFocusRef.current = aboutFocus;
    contactFocusRef.current = contactFocus;

    // --------------------------------------
    // 3. ORGANIC NETWORK MOVEMENT
    // --------------------------------------

    const totalFocus = Math.max(
      aboutZoom,
      skillsZoom,
      projectZoom,
      contactZoom
    );

    const mouseInfluence = 1 - totalFocus * 0.85;

    groupRef.current.rotation.y =
      Math.sin(time * 0.12) * 0.025 +
      mouse.current.x * 0.035 * mouseInfluence;

    groupRef.current.rotation.x =
      Math.sin(time * 0.1) * 0.018 -
      mouse.current.y * 0.025 * mouseInfluence;

    // --------------------------------------
    // 4. BASE CONNECTION VISIBILITY
    // --------------------------------------

    baseMaterialRefs.current.forEach((material, layer) => {
      if (!material) return;

      const defaultOpacity = 0.30;

      const aboutOpacity =
        layer === 0 ? 0.12 : 0.045;

      const skillsOpacity =
        layer === 1 || layer === 2 ? 0.19 : 0.045;

      const projectsOpacity =
        layer === 2 || layer === 3 ? 0.13 : 0.035;

      const contactOpacity =
        layer === 3 ? 0.025 : 0.008;

      let opacity = THREE.MathUtils.lerp(
        defaultOpacity,
        aboutOpacity,
        aboutFocus
      );

      opacity = THREE.MathUtils.lerp(
        opacity,
        skillsOpacity,
        skillsFocus
      );

      opacity = THREE.MathUtils.lerp(
        opacity,
        projectsOpacity,
        projectFocus
      );

      opacity = THREE.MathUtils.lerp(
        opacity,
        contactOpacity,
        contactFocus
      );

      material.opacity = opacity;
    });

    // About connection highlights
    aboutMaterialRefs.current.forEach((material, layer) => {
      if (!material) return;

      material.opacity =
        layer === 0 ? 0.9 * aboutFocus : 0;
    });

    // Skills connection highlights
    skillsMaterialRefs.current.forEach((material, layer) => {
      if (!material) return;

      const relevant = layer === 1 || layer === 2;

      material.opacity = relevant
        ? 0.95 * skillsFocus
        : 0;
    });

    // Project incoming connection highlights
    projectMaterialRefs.current.forEach((material, layer) => {
      if (!material) return;

      material.opacity =
        layer === 2 ? 1.0 * projectFocus : 0;
    });

    // Contact/output connection highlights
    contactMaterialRefs.current.forEach((material, layer) => {
      if (!material) return;

      material.opacity =
        layer === 3 ? 1.0 * contactFocus : 0;
    });

    // --------------------------------------
    // 5. NEURON ACTIVATION
    // --------------------------------------

    network.nodes.forEach((node, index) => {
      const group = nodeGroupRefs.current[index];
      const body = nodeMaterialRefs.current[index];
      const glow = glowMaterialRefs.current[index];
      const glowMesh = glowMeshRefs.current[index];

      const ring = ringMaterialRefs.current[index];
      const ringMesh = ringMeshRefs.current[index];

      if (!group || !body || !glow) return;

      const activation =
        (Math.sin(time * 1.5 + index * 0.73) + 1) / 2;

      let aboutOpacity = 0.12;
      let skillsOpacity = 0.16;
      let projectsOpacity = 0.12;
      let contactOpacity = 0.04;

      if (node.layer === 0) {
        aboutOpacity = 1;
        skillsOpacity = 0.12;
        projectsOpacity = 0.10;
        contactOpacity = 0.025;
      }

      if (node.layer === 1) {
        aboutOpacity = 0.22;
        skillsOpacity = 1;
        projectsOpacity = 0.18;
        contactOpacity = 0.025;
      }

      if (node.layer === 2) {
        aboutOpacity = 0.14;
        skillsOpacity = 1;
        projectsOpacity = 0.48;
        contactOpacity = 0.16;
      }

      if (node.layer === 3) {
        aboutOpacity = 0.10;
        skillsOpacity = 0.38;
        projectsOpacity = 1;
        contactOpacity = 0.38;
      }

      if (node.layer === 4) {
        aboutOpacity = 0.10;
        skillsOpacity = 0.18;
        projectsOpacity = 0.18;
        contactOpacity = 1;
      }

      let opacity = THREE.MathUtils.lerp(
        1,
        aboutOpacity,
        aboutFocus
      );

      opacity = THREE.MathUtils.lerp(
        opacity,
        skillsOpacity,
        skillsFocus
      );

      opacity = THREE.MathUtils.lerp(
        opacity,
        projectsOpacity,
        projectFocus
      );

      opacity = THREE.MathUtils.lerp(
        opacity,
        contactOpacity,
        contactFocus
      );

      let scale = 1 + activation * 0.025;

      if (node.layer === 0) {
        scale += aboutFocus * 0.85;
      }

      if (node.layer === 1 || node.layer === 2) {
        scale += skillsFocus * 0.18;
      }

      if (node.layer === 3) {
        scale += projectFocus * 0.95;
      }

      if (node.layer === 4) {
        scale += contactFocus * 1.35;
      }

      group.scale.setScalar(scale);
      body.opacity = opacity;

      // Focused neurons glow more strongly
      let focusGlow = 0;

      if (node.layer === 0) {
        focusGlow = aboutFocus;
      } else if (node.layer === 1 || node.layer === 2) {
        focusGlow = skillsFocus;
      } else if (node.layer === 3) {
        focusGlow = projectFocus;
      } else if (node.layer === 4) {
        focusGlow = contactFocus;
      }

      glow.opacity =
        opacity * (0.08 + focusGlow * 0.22);

      if (glowMesh) {
        glowMesh.scale.setScalar(
          2.2 + focusGlow * 1.0
        );
      }

      // Rotating highlight rings on input, project and output neurons
      if (ring) {
        const ringFocus =
          node.layer === 0
            ? aboutFocus
            : node.layer === 3
              ? projectFocus
              : node.layer === 4
                ? contactFocus
                : 0;

        ring.opacity =
          ringFocus *
          (0.06 + Math.pow(activation, 4) * 0.25);
      }

      if (ringMesh) {
        ringMesh.rotation.z =
          time * 0.07 + index * 0.28;
      }
    });

    // --------------------------------------
    // 6. FORWARD SIGNAL PROPAGATION
    // --------------------------------------

    const cycleTime = (time * 0.52) % 4.25;

    const signalAttribute =
      network.signalGeometry.attributes.position;

    const positions = signalAttribute.array;

    network.edges.forEach((edge, index) => {
      const source = network.nodes[edge.from];
      const target = network.nodes[edge.to];

      const offset = index * 3;

      let signalProgress = 0;

      if (contactFocus > 0.3) {
        // Contact: signals entering Layer 05
        if (!edge.highlightContact) {
          positions[offset] = -100;
          positions[offset + 1] = -100;
          positions[offset + 2] = -100;
          return;
        }

        signalProgress =
          (time * 0.28 + edge.phase + 0.3) % 1;

      } else if (projectFocus > 0.3) {
        // Projects: signals entering Layer 04
        if (!edge.highlightProjects) {
          positions[offset] = -100;
          positions[offset + 1] = -100;
          positions[offset + 2] = -100;
          return;
        }

        signalProgress =
          (time * 0.28 + edge.phase) % 1;

      } else if (skillsFocus > 0.3) {
        // Skills: signals across the hidden layers
        if (!edge.highlightSkills) {
          positions[offset] = -100;
          positions[offset + 1] = -100;
          positions[offset + 2] = -100;
          return;
        }

        signalProgress =
          (time * 0.25 + edge.phase + edge.layer * 0.21) % 1;

      } else if (aboutFocus > 0.3) {
        // About: input-to-core signals
        if (!edge.highlightAbout) {
          positions[offset] = -100;
          positions[offset + 1] = -100;
          positions[offset + 2] = -100;
          return;
        }

        signalProgress =
          (time * 0.30 + edge.phase) % 1;

      } else {
        // Home: full forward propagation
        const start =
          edge.layer * 0.86 + edge.phase * 0.12;

        signalProgress =
          (cycleTime - start) / 0.72;

        if (signalProgress < 0 || signalProgress > 1) {
          positions[offset] = -100;
          positions[offset + 1] = -100;
          positions[offset + 2] = -100;
          return;
        }
      }

      positions[offset] = THREE.MathUtils.lerp(
        source.position[0],
        target.position[0],
        signalProgress
      );

      positions[offset + 1] = THREE.MathUtils.lerp(
        source.position[1],
        target.position[1],
        signalProgress
      );

      positions[offset + 2] = THREE.MathUtils.lerp(
        source.position[2],
        target.position[2],
        signalProgress
      );
    });

    signalAttribute.needsUpdate = true;

    if (signalMaterialRef.current) {
      signalMaterialRef.current.opacity = 0.95;
    }

    // --------------------------------------
    // 7. CAMERA TARGETS
    // --------------------------------------

    const groupX = groupRef.current.position.x;
    const groupScale = groupRef.current.scale.x;

    // Layer 01 — About
    const inputWorldX =
      groupX - 4.5 * groupScale;

    aboutCamera.current.set(
      inputWorldX - 1.35,
      0.1,
      4.5
    );

    aboutLook.current.set(
      inputWorldX + 0.18,
      0,
      0
    );

    // Layers 02 and 03 — Skills
    const skillsCenterX =
      groupX +
      ((LAYERS[1].x + LAYERS[2].x) / 2) *
      groupScale;

    skillsCamera.current.set(
      skillsCenterX,
      0,
      7.0
    );

    skillsLook.current.set(
      skillsCenterX,
      0,
      0
    );

    // Layer 04 — Projects
    const projectWorldX =
      groupX + LAYERS[3].x * groupScale;

    projectCamera.current.set(
      projectWorldX,
      0,
      5.0
    );

    projectLook.current.set(
      projectWorldX,
      0,
      0
    );

    // Layer 05 — Contact/output
    const contactWorldX =
      groupX + LAYERS[4].x * groupScale;

    contactCamera.current.set(
      contactWorldX,
      0,
      4.0
    );

    contactLook.current.set(
      contactWorldX,
      0,
      0
    );

    // --------------------------------------
    // 8. SEQUENTIAL CAMERA TRANSITION
    // --------------------------------------

    // Home -> About -> Skills -> Projects -> Contact

    cameraGoal.current
      .copy(homeCamera.current)
      .lerp(aboutCamera.current, aboutZoom)
      .lerp(skillsCamera.current, skillsZoom)
      .lerp(projectCamera.current, projectZoom)
      .lerp(contactCamera.current, contactZoom);

    lookGoal.current
      .copy(homeLook.current)
      .lerp(aboutLook.current, aboutZoom)
      .lerp(skillsLook.current, skillsZoom)
      .lerp(projectLook.current, projectZoom)
      .lerp(contactLook.current, contactZoom);

    // Reduce mouse parallax during close-ups
    const parallax = 1 - totalFocus;

    cameraGoal.current.x +=
      mouse.current.x * 0.08 * parallax;

    cameraGoal.current.y +=
      mouse.current.y * 0.06 * parallax;

    state.camera.position.lerp(
      cameraGoal.current,
      1 - Math.exp(-3 * delta)
    );

    state.camera.lookAt(lookGoal.current);

    // --------------------------------------
    // 9. CINEMATIC LENS TRANSITION
    // --------------------------------------

    if (state.camera.isPerspectiveCamera) {
      let targetFov = THREE.MathUtils.lerp(
        40,
        46,
        aboutZoom
      );

      targetFov = THREE.MathUtils.lerp(
        targetFov,
        42,
        skillsZoom
      );

      targetFov = THREE.MathUtils.lerp(
        targetFov,
        40,
        projectZoom
      );

      targetFov = THREE.MathUtils.lerp(
        targetFov,
        34,
        contactZoom
      );

      state.camera.fov = THREE.MathUtils.damp(
        state.camera.fov,
        targetFov,
        2.5,
        delta
      );

      state.camera.updateProjectionMatrix();
    }
  });

  // ========================================
  // THREE.JS SCENE
  // ========================================

  return (
    <group
      ref={groupRef}
      position={[1.85, 0, 0]}
    >
      {/* BASE CONNECTIONS AND SECTION HIGHLIGHTS */}
      {network.connectionGeometries.map((set, index) => (
        <group key={index}>
          {/* Base connections */}
          <lineSegments
            geometry={set.base}
            frustumCulled={false}
          >
            <lineBasicMaterial
              ref={(material) => {
                baseMaterialRefs.current[index] = material;
              }}
              vertexColors
              transparent
              opacity={0.30}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
              toneMapped={false}
            />
          </lineSegments>

          {/* About connections */}
          <lineSegments
            geometry={set.about}
            frustumCulled={false}
          >
            <lineBasicMaterial
              ref={(material) => {
                aboutMaterialRefs.current[index] = material;
              }}
              vertexColors
              transparent
              opacity={0}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
              toneMapped={false}
            />
          </lineSegments>

          {/* Skills connections */}
          <lineSegments
            geometry={set.skills}
            frustumCulled={false}
          >
            <lineBasicMaterial
              ref={(material) => {
                skillsMaterialRefs.current[index] = material;
              }}
              vertexColors
              transparent
              opacity={0}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
              toneMapped={false}
            />
          </lineSegments>

          {/* Project connections */}
          <lineSegments
            geometry={set.projects}
            frustumCulled={false}
          >
            <lineBasicMaterial
              ref={(material) => {
                projectMaterialRefs.current[index] = material;
              }}
              vertexColors
              transparent
              opacity={0}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
              toneMapped={false}
            />
          </lineSegments>

          {/* Contact/output connections */}
          <lineSegments
            geometry={set.contact}
            frustumCulled={false}
          >
            <lineBasicMaterial
              ref={(material) => {
                contactMaterialRefs.current[index] = material;
              }}
              vertexColors
              transparent
              opacity={0}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
              toneMapped={false}
            />
          </lineSegments>
        </group>
      ))}

      {/* SIGNAL PARTICLES */}
      <points
        geometry={network.signalGeometry}
        frustumCulled={false}
      >
        <pointsMaterial
          ref={signalMaterialRef}
          vertexColors
          size={0.11}
          sizeAttenuation
          transparent
          opacity={0.95}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </points>

      {/* ALL 23 NEURONS */}
      {network.nodes.map((node, index) => (
        <group
          key={node.id}
          ref={(group) => {
            nodeGroupRefs.current[index] = group;
          }}
          position={node.position}
        >
          {/* OUTER GLOW */}
          <mesh
            ref={(mesh) => {
              glowMeshRefs.current[index] = mesh;
            }}
            scale={2.2}
          >
            <sphereGeometry
              args={[node.radius, 20, 20]}
            />

            <meshBasicMaterial
              ref={(material) => {
                glowMaterialRefs.current[index] = material;
              }}
              color={node.color}
              transparent
              opacity={0.09}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
              toneMapped={false}
            />
          </mesh>

          {/* MAIN NEURON */}
          <mesh>
            <sphereGeometry
              args={[node.radius, 24, 24]}
            />

            <meshBasicMaterial
              ref={(material) => {
                nodeMaterialRefs.current[index] = material;
              }}
              color={node.color}
              transparent
              opacity={1}
              depthWrite={false}
              toneMapped={false}
            />
          </mesh>

          {/* ROTATING INPUT, PROJECT AND OUTPUT RINGS */}
          {(node.layer === 0 || node.layer === 3 || node.layer === 4) && (
            <mesh
              ref={(mesh) => {
                ringMeshRefs.current[index] = mesh;
              }}
            >
              <torusGeometry
                args={[
                  node.radius * 2.2,
                  0.0035,
                  6,
                  64,
                ]}
              />

              <meshBasicMaterial
                ref={(material) => {
                  ringMaterialRefs.current[index] = material;
                }}
                color={
                  node.layer === 0
                    ? "#A5F2FF"
                    : node.layer === 3
                      ? "#D7C9FF"
                      : "#B8FFE0"
                }
                transparent
                opacity={0}
                blending={THREE.AdditiveBlending}
                depthWrite={false}
                toneMapped={false}
              />
            </mesh>
          )}

          {/* INPUT LABELS */}
          {node.layer === 0 && (
            <InputNodeLabel
              index={index}
              focusRef={aboutFocusRef}
            />
          )}

          {/* OUTPUT LABELS */}
          {node.layer === 4 && (
            <OutputNodeLabel
              label={node.label}
              focusRef={contactFocusRef}
            />
          )}
        </group>
      ))}
    </group>
  );
}

export default NeuralNetwork;
