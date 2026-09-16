"use client";

import React, { CSSProperties, useEffect, useRef, useState, useCallback } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

const DARK = "#2C3328";
const LIGHT = "#DCFFC7";
const ACCENT = "#99C555";

const COMPONENTS = [
  {
    id: "insert",
    label: "3D Printed Insert",
    description: "Clear PETG — houses all components and presses the camera flush against the glass wall.",
    patterns: ["3D Printed Insert", "Clear Clip", "Orange clip", "Component116"],
    explodeDir: new THREE.Vector3(0, 1, 0),
    explodeDist: 60,
  },
  {
    id: "camera",
    label: "Camera Module 3 Wide NoIR",
    description: "12MP wide-angle, fixed focus, no IR filter. Enhanced low-light sensitivity.",
    patterns: ["Camera_module_3_wide"],
    explodeDir: new THREE.Vector3(-1, 0.2, 0),
    explodeDist: 130,
  },
  {
    id: "pi",
    label: "Raspberry Pi 3A+",
    description: "Runs Raspberry Pi OS Lite. Streams live 1080p video over USB gadget ethernet.",
    patterns: ["RaspberryPi 3 A+"],
    explodeDir: new THREE.Vector3(0, -1, 0.5),
    explodeDist: 110,
  },
  {
    id: "powerbank",
    label: "Power Bank",
    description: "INIU Pocket Rocket P50 — 10,000mAh. Powers the Pi and LEDs for 4–6 hours.",
    patterns: ["Power Bank"],
    explodeDir: new THREE.Vector3(0.8, 0.8, 0),
    explodeDist: 120,
  },
  {
    id: "gland",
    label: "PG7 Cable Gland",
    description: "Waterproof cable gland for the USB tether cable. Hand-tighten only.",
    patterns: ["69915K46"],
    explodeDir: new THREE.Vector3(0, 1.2, -1),
    explodeDist: 100,
  },
  {
    id: "leds",
    label: "10mm White LEDs",
    description: "Always-on. Light diffused through 4mm of clear PETG for even illumination.",
    patterns: ["LED 10mm White"],
    explodeDir: new THREE.Vector3(-1.2, -0.8, 0),
    explodeDist: 90,
  },
  {
    id: "magnets",
    label: "Magnets",
    description: "Hold the power bank retention arm — tool-free removal for recharging.",
    patterns: ["Magnet"],
    explodeDir: new THREE.Vector3(1.2, 0.4, 0),
    explodeDist: 80,
  },
  {
    id: "wago",
    label: "Wago 221-412 Connectors",
    description: "Three 2-wire connectors splice GND, D+, D− of the USB tether. No soldering.",
    patterns: ["Wago", "Bauteile"],
    explodeDir: new THREE.Vector3(0.3, -1.2, -0.8),
    explodeDist: 95,
  },
  {
    id: "usb",
    label: "USB Tether",
    description: "USB-A cable, 5V wire snipped. Carries live video to your laptop at the surface.",
    patterns: ["USB to wago"],
    explodeDir: new THREE.Vector3(1, -0.8, 0.5),
    explodeDist: 85,
  },
];

export default function Home() {
  const mountRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const frameRef = useRef<number>(0);
  const modelRef = useRef<THREE.Object3D | null>(null);
  const nodeGroupMapRef = useRef<Record<string, THREE.Object3D[]>>({});
  const originalPositionsRef = useRef<Record<string, THREE.Vector3>>({});
  const rotationRef = useRef({ x: -0.25, y: 0.5 });
  const pointerRef = useRef({ down: false, lastX: 0, lastY: 0 });
  const autoRotRef = useRef(true);
  const explodeProgressRef = useRef(0);
  const explodeAnimRef = useRef<number>(0);

  const [exploded, setExploded] = useState(false);
  const [activeComponent, setActiveComponent] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [explodeProgress, setExplodeProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  const getComponentForNode = useCallback((nodeName: string) => {
    for (const comp of COMPONENTS) {
      if (comp.patterns.some(p => nodeName.includes(p))) return comp;
    }
    return null;
  }, []);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(DARK);
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(42, mount.clientWidth / mount.clientHeight, 0.1, 10000);
    camera.position.set(0, 60, 380);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    mount.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Lighting
    scene.add(new THREE.AmbientLight(0xffffff, 0.65));
    const key = new THREE.DirectionalLight(0xffffff, 1.3);
    key.position.set(200, 300, 200);
    scene.add(key);
    const fill = new THREE.DirectionalLight(0x88ff88, 0.25);
    fill.position.set(-200, 100, -100);
    scene.add(fill);
    const rim = new THREE.DirectionalLight(0xffffff, 0.35);
    rim.position.set(0, -200, -200);
    scene.add(rim);

    // Subtle grid
    const grid = new THREE.GridHelper(800, 40, new THREE.Color(ACCENT), new THREE.Color(DARK));
    (grid.material as THREE.Material).opacity = 0.18;
    (grid.material as THREE.Material).transparent = true;
    grid.position.y = -100;
    scene.add(grid);

    // Load GLB
    const loader = new GLTFLoader();
    loader.load(
      "/subsurfaceXL.glb",
      (gltf) => {
        const model = gltf.scene;
        modelRef.current = model;

        const box = new THREE.Box3().setFromObject(model);
        const centre = box.getCenter(new THREE.Vector3());
        model.position.sub(centre);

        const size = box.getSize(new THREE.Vector3()).length();
        const scale = 220 / size;
        model.scale.setScalar(scale);

        const nodeGroupMap: Record<string, THREE.Object3D[]> = {};
        const originalPositions: Record<string, THREE.Vector3> = {};

        model.traverse((node) => {
          const comp = getComponentForNode(node.name);
          if (comp) {
            if (!nodeGroupMap[comp.id]) nodeGroupMap[comp.id] = [];
            nodeGroupMap[comp.id].push(node);
            originalPositions[node.uuid] = node.position.clone();
          }
          if ((node as THREE.Mesh).isMesh) {
            const mesh = node as THREE.Mesh;
            const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
            mats.forEach((mat: any) => {
              if (mat.name?.includes("Acrylic") || mat.name?.includes("Clear")) {
                mat.transparent = true;
                mat.opacity = 0.3;
                mat.roughness = 0.05;
              }
            });
          }
        });

        nodeGroupMapRef.current = nodeGroupMap;
        originalPositionsRef.current = originalPositions;
        scene.add(model);
        setLoading(false);
      },
      undefined,
      () => setLoading(false)
    );

    // Animate
    const animate = () => {
      frameRef.current = requestAnimationFrame(animate);
      if (autoRotRef.current && !pointerRef.current.down) {
        rotationRef.current.y += 0.003;
      }
      if (modelRef.current) {
        modelRef.current.rotation.x = rotationRef.current.x;
        modelRef.current.rotation.y = rotationRef.current.y;
      }
      renderer.render(scene, camera);
    };
    animate();

    // Resize
    const onResize = () => {
      if (!mount) return;
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };
    window.addEventListener("resize", onResize);

    // Pointer drag
    const onDown = (e: PointerEvent) => {
      pointerRef.current = { down: true, lastX: e.clientX, lastY: e.clientY };
      autoRotRef.current = false;
    };
    const onMove = (e: PointerEvent) => {
      if (!pointerRef.current.down) return;
      const dx = e.clientX - pointerRef.current.lastX;
      const dy = e.clientY - pointerRef.current.lastY;
      rotationRef.current.y += dx * 0.007;
      rotationRef.current.x = Math.max(-1.2, Math.min(1.2, rotationRef.current.x + dy * 0.007));
      pointerRef.current.lastX = e.clientX;
      pointerRef.current.lastY = e.clientY;
    };
    const onUp = () => { pointerRef.current.down = false; };

    mount.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);

    return () => {
      cancelAnimationFrame(frameRef.current);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      renderer.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, [getComponentForNode]);

  // Scroll detection
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const animateExplode = useCallback((toExploded: boolean) => {
    cancelAnimationFrame(explodeAnimRef.current);
    const duration = 1100;
    const start = performance.now();
    const startP = explodeProgressRef.current;
    const targetP = toExploded ? 1 : 0;

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const ease = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
      const p = startP + (targetP - startP) * ease;
      explodeProgressRef.current = p;
      setExplodeProgress(p);

      COMPONENTS.forEach(comp => {
        const nodes = nodeGroupMapRef.current[comp.id] || [];
        const offset = comp.explodeDir.clone().normalize().multiplyScalar(comp.explodeDist * p);
        nodes.forEach(node => {
          const orig = originalPositionsRef.current[node.uuid];
          if (orig) node.position.copy(orig).add(offset);
        });
      });

      if (t < 1) explodeAnimRef.current = requestAnimationFrame(tick);
    };
    explodeAnimRef.current = requestAnimationFrame(tick);
  }, []);

  const toggleExplode = () => {
    const next = !exploded;
    setExploded(next);
    autoRotRef.current = false;
    animateExplode(next);
  };

  const active = COMPONENTS.find(c => c.id === activeComponent);

  return (
    <main style={{ background: DARK, color: LIGHT, fontFamily: "adobe-jenson-pro-caption, serif" }}>

      {/* NAV */}
      <nav style={{
        ...styles.nav,
        background: scrolled ? "rgba(44,51,40,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(220,255,199,0.08)" : "none",
        transition: "background 0.4s, border 0.4s",
      }}>
        <a href="/" style={{ display: "block", lineHeight: 0 }}>
          <img src="/logo.svg" alt="Subsurface" style={{ height: "64px", width: "auto", display: "block" }} />
        </a>
        <div style={styles.navLinks}>
          <a href="/build" style={styles.navLink}>Build</a>
          <a href="/deploy" style={styles.navLink}>Deploy</a>
          <a href="/map" style={styles.navLink}>Map</a>
        </div>
      </nav>

      {/* 3D HERO */}
      <section style={{ position: "relative", width: "100%", height: "100vh" }}>

        {/* Viewport */}
        <div
          ref={mountRef}
          style={{ position: "absolute", inset: 0, cursor: "grab" }}
        />

        {/* Loading */}
        {loading && (
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: "1rem", pointerEvents: "none" }}>
            <div style={{ width: 40, height: 40, border: `1.5px solid ${ACCENT}`, borderTopColor: "transparent", borderRadius: "50%", animation: "spin 1s linear infinite" }} />
            <span style={{ color: LIGHT, fontSize: "0.7rem", opacity: 0.5, letterSpacing: "0.12em" }}>Loading model</span>
            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
          </div>
        )}

        {/* Top-left label */}
        <div style={{ position: "absolute", top: "6rem", left: "2.5rem", pointerEvents: "none" }}>
          <div style={{ color: ACCENT, fontSize: "0.6rem", letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "0.5rem", opacity: 0.8 }}>Subsurface XL</div>
          <p style={{ color: LIGHT, fontSize: "1.5rem", fontWeight: 400, margin: 0, lineHeight: 1.2, fontFamily: "adobe-jenson-pro-display, serif", maxWidth: 260, opacity: 0.9 }}>
            An underwater camera for citizen science.
          </p>
        </div>

        {/* Controls — bottom left */}
        <div style={{ position: "absolute", bottom: "2rem", left: "2.5rem", display: "flex", gap: "0.75rem", alignItems: "center" }}>
          <button onClick={toggleExplode} style={{
            background: exploded ? ACCENT : "transparent",
            color: exploded ? DARK : LIGHT,
            border: `1px solid ${ACCENT}`,
            padding: "0.55rem 1.5rem",
            fontSize: "0.72rem",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            cursor: "pointer",
            fontFamily: '"clother", sans-serif',
            fontWeight: 700,
            transition: "all 0.25s",
          }}>
            {exploded ? "Assemble" : "Explode"}
          </button>
          <button onClick={() => { autoRotRef.current = !autoRotRef.current; }} style={{
            background: "transparent",
            color: LIGHT,
            border: "1px solid rgba(220,255,199,0.2)",
            padding: "0.55rem 1rem",
            fontSize: "0.65rem",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            cursor: "pointer",
            fontFamily: '"clother", sans-serif',
            fontWeight: 700,
            opacity: 0.5,
          }}>
            Auto-rotate
          </button>
        </div>

        {/* Drag hint */}
        {!loading && (
          <div style={{ position: "absolute", bottom: "2.6rem", left: "50%", transform: "translateX(-50%)", color: LIGHT, fontSize: "0.6rem", opacity: 0.25, letterSpacing: "0.12em", pointerEvents: "none", textTransform: "uppercase" }}>
            Drag to rotate
          </div>
        )}

        {/* Component panel — right side */}
        <div style={{
          position: "absolute",
          right: 0,
          top: 0,
          bottom: 0,
          width: 240,
          background: "rgba(44,51,40,0.75)",
          backdropFilter: "blur(16px)",
          borderLeft: "1px solid rgba(220,255,199,0.08)",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}>
          <div style={{ padding: "6rem 1.25rem 0.75rem", borderBottom: "1px solid rgba(220,255,199,0.08)" }}>
            <div style={{ color: LIGHT, fontSize: "0.6rem", letterSpacing: "0.14em", opacity: 0.35, textTransform: "uppercase" }}>Components</div>
          </div>

          <div style={{ flex: 1, overflowY: "auto", padding: "0.4rem 0" }}>
            {COMPONENTS.map(comp => (
              <button
                key={comp.id}
                onClick={() => { setActiveComponent(comp.id === activeComponent ? null : comp.id); autoRotRef.current = false; }}
                style={{
                  width: "100%",
                  textAlign: "left",
                  background: activeComponent === comp.id ? "rgba(153,197,85,0.1)" : "transparent",
                  border: "none",
                  borderLeft: `2px solid ${activeComponent === comp.id ? ACCENT : "transparent"}`,
                  padding: "0.55rem 1.25rem",
                  cursor: "pointer",
                  transition: "all 0.15s",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "0.55rem" }}>
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: ACCENT, flexShrink: 0, opacity: activeComponent === comp.id ? 1 : 0.4 }} />
                  <span style={{ color: activeComponent === comp.id ? LIGHT : `${LIGHT}88`, fontSize: "0.68rem", lineHeight: 1.35, fontFamily: "adobe-jenson-pro-caption, serif" }}>
                    {comp.label}
                  </span>
                </div>
              </button>
            ))}
          </div>

          {active && (
            <div style={{ padding: "1rem 1.25rem", borderTop: "1px solid rgba(220,255,199,0.08)", background: "rgba(153,197,85,0.05)" }}>
              <div style={{ color: ACCENT, fontSize: "0.58rem", letterSpacing: "0.12em", marginBottom: "0.45rem", textTransform: "uppercase" }}>{active.label}</div>
              <p style={{ color: LIGHT, fontSize: "0.7rem", lineHeight: 1.65, margin: 0, opacity: 0.7, fontFamily: "adobe-jenson-pro-caption, serif", fontStyle: "italic" }}>{active.description}</p>
            </div>
          )}

          {explodeProgress > 0 && (
            <div style={{ padding: "0.75rem 1.25rem", borderTop: "1px solid rgba(220,255,199,0.08)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.35rem" }}>
                <span style={{ color: LIGHT, fontSize: "0.58rem", opacity: 0.35, letterSpacing: "0.1em", textTransform: "uppercase" }}>Explode</span>
                <span style={{ color: ACCENT, fontSize: "0.58rem", opacity: 0.65 }}>{Math.round(explodeProgress * 100)}%</span>
              </div>
              <div style={{ height: 1, background: "rgba(220,255,199,0.1)" }}>
                <div style={{ height: "100%", width: `${explodeProgress * 100}%`, background: ACCENT, transition: "width 0.04s" }} />
              </div>
            </div>
          )}
        </div>

        {/* Scroll cue */}
        <div style={{ position: "absolute", bottom: "2rem", right: "calc(240px + 1.5rem)", display: "flex", flexDirection: "column", alignItems: "center", gap: "0.4rem", opacity: 0.3, pointerEvents: "none", animation: "bob 2s ease-in-out infinite" }}>
          <span style={{ color: LIGHT, fontSize: "0.58rem", letterSpacing: "0.12em", textTransform: "uppercase" }}>Scroll</span>
          <svg width="12" height="20" viewBox="0 0 12 20" fill="none">
            <path d="M6 0v16M1 11l5 5 5-5" stroke={LIGHT} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <style>{`@keyframes bob { 0%,100%{transform:translateY(0)} 50%{transform:translateY(5px)} }`}</style>
        </div>
      </section>

      {/* EDITORIAL GRID */}
      <section style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        <div style={styles.grid}>

          <div style={styles.leftCol}>
            <p style={styles.rotatedText}>
              Subsurface <em>is</em> a participatory framework that enables people to build,
              deploy, and use low-cost underwater cameras to observe and document local aquatic environments.
            </p>
          </div>

          <div style={styles.dividerWrap}><div style={styles.dividerLine} /></div>

          <a href="/build" style={{ ...styles.storyCol, paddingTop: "3rem" }}>
            <div style={styles.numberRow}>
              <span style={styles.storyNumber}>01</span>
              <span style={styles.storyLabel}>Build</span>
            </div>
            <div style={styles.imageWrapper}>
              <img src="/build.jpg" alt="Build" className="story-image" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
            <p style={styles.storyCaption}>
              Build a low-cost underwater camera from open-source hardware. Choose between the Lite (ESP32) or XL (Raspberry Pi) version.
            </p>
          </a>

          <div style={styles.dividerWrap}><div style={styles.dividerLine} /></div>

          <a href="/deploy" style={{ ...styles.storyCol, paddingTop: "10rem" }}>
            <div style={styles.numberRow}>
              <span style={styles.storyNumber}>02</span>
              <span style={styles.storyLabel}>Deploy</span>
            </div>
            <div style={styles.imageWrapper}>
              <img src="/deploy.jpg" alt="Deploy" className="story-image" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
            <p style={styles.storyCaption}>
              Deploy your camera responsibly. Guidance on placement, tethering, orientation, and environmental ethics.
            </p>
          </a>

          <div style={styles.dividerWrap}><div style={styles.dividerLine} /></div>

          <a href="/map" style={{ ...styles.storyCol, paddingTop: "3rem" }}>
            <div style={styles.numberRow}>
              <span style={styles.storyNumber}>03</span>
              <span style={styles.storyLabel}>Map</span>
            </div>
            <div style={styles.imageWrapper}>
              <img src="/map.jpg" alt="Map" className="story-image" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
            <p style={styles.storyCaption}>
              Upload footage and record observations linked to a map. Contribute to a distributed archive of aquatic environments.
            </p>
          </a>

        </div>
      </section>

    </main>
  );
}

const styles: Record<string, CSSProperties> = {
  nav: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "1.25rem 2.5rem",
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 200,
  },
  navLinks: { display: "flex", gap: "2.5rem" },
  navLink: {
    fontFamily: '"clother", sans-serif',
    fontWeight: 700,
    fontSize: "0.85rem",
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    textDecoration: "none",
    color: LIGHT,
    opacity: 0.7,
  },
  grid: {
    display: "flex",
    flexDirection: "row",
    alignItems: "stretch",
    flex: 1,
    minHeight: "100vh",
  },
  leftCol: {
    width: "220px",
    minWidth: "220px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "3rem 0",
  },
  rotatedText: {
    writingMode: "vertical-rl",
    transform: "rotate(180deg)",
    fontSize: "1.45rem",
    lineHeight: 1.35,
    fontFamily: "adobe-jenson-pro-caption, serif",
    fontWeight: 400,
    fontStyle: "italic",
    maxHeight: "85vh",
    color: LIGHT,
    margin: 0,
    padding: "0 1.5rem",
  },
  dividerWrap: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "stretch",
    width: "1px",
  },
  dividerLine: {
    width: "1px",
    height: "55vh",
    background: "rgba(220,255,199,0.2)",
  },
  storyCol: {
    flex: 1,
    padding: "3rem 2.5rem",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textDecoration: "none",
    color: "inherit",
    cursor: "pointer",
  },
  numberRow: {
    display: "flex",
    flexDirection: "row",
    alignItems: "flex-start",
    gap: "0.6rem",
    marginBottom: "-1.8rem",
    position: "relative",
    zIndex: 2,
    width: "85%",
  },
  storyNumber: {
    fontFamily: "adobe-jenson-pro-display, serif",
    fontWeight: 700,
    fontSize: "5.5rem",
    lineHeight: 1,
    color: LIGHT,
    letterSpacing: "-0.02em",
  },
  storyLabel: {
    fontFamily: '"clother", sans-serif',
    fontWeight: 700,
    fontSize: "0.85rem",
    letterSpacing: "0.1em",
    textTransform: "uppercase",
    color: ACCENT,
    paddingTop: "0.6rem",
    lineHeight: 1,
  },
  imageWrapper: {
    width: "85%",
    aspectRatio: "3/4",
    marginBottom: "1.5rem",
    overflow: "hidden",
    position: "relative",
    zIndex: 1,
  },
  storyCaption: {
    fontSize: "1rem",
    lineHeight: 1.6,
    fontFamily: "adobe-jenson-pro-caption, serif",
    fontWeight: 400,
    fontStyle: "italic",
    margin: 0,
    color: LIGHT,
    opacity: 0.85,
    width: "85%",
  },
};
