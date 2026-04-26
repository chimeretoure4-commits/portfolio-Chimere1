"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Text, Sphere, Box, Plane, Torus, Line, Points } from "@react-three/drei";
import * as THREE from "three";

const techBadges = [
  { label: "React", color: "#61dafb" },
  { label: "Node.js", color: "#3c873a" },
  { label: "MongoDB", color: "#47a248" },
  { label: "Docker", color: "#2496ed" },
  { label: "Git", color: "#f05032" },
  { label: "Vue.js", color: "#4fc08d" },
  { label: "TypeScript", color: "#3178c6" },
  { label: "Express", color: "#000000" },
  { label: "PostgreSQL", color: "#336791" },
  { label: "AWS", color: "#ff9900" },
];

const consoleCommands = [
  "npm install && npm run build",
  "git push origin main",
  "curl -X POST /api/deploy",
  "yarn test --watchAll",
  "docker compose up --build",
];

const codeLines = [
  "const api = await fetch('/api/data');",
  "const schema = new mongoose.Schema({",
  "  name: String,",
  "  createdAt: Date,",
  "});",
  "const response = await api.json();",
  "return <MainLayout>{children}</MainLayout>;",
  "server.listen(process.env.PORT || 3000);",
];

function createCanvasTexture(width, height, drawCallback) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  drawCallback(ctx, canvas);
  const texture = new THREE.CanvasTexture(canvas);
  texture.encoding = THREE.sRGBEncoding;
  texture.needsUpdate = true;
  return texture;
}

function TechSprite({ label, color, position, scale = 1 }) {
  const texture = useMemo(() => {
    const size = 256;
    return createCanvasTexture(size, size, (ctx, canvas) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const gradient = ctx.createRadialGradient(
        size * 0.4,
        size * 0.35,
        0,
        size * 0.4,
        size * 0.35,
        size * 0.55
      );
      gradient.addColorStop(0, "rgba(255,255,255,0.9)");
      gradient.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, size * 0.34, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, size * 0.34, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#ffffff";
      ctx.font = "700 36px 'Segoe UI', sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(label, size / 2, size / 2);
    });
  }, [label, color]);

  const spriteRef = useRef();

  useFrame((state) => {
    if (spriteRef.current) {
      spriteRef.current.rotation.z += 0.005;
      spriteRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.3 + position[0]) * 0.08;
    }
  });

  return (
    <sprite ref={spriteRef} position={position} scale={[scale * 1.4, scale * 1.4, scale * 1.4]}>
      <spriteMaterial map={texture} transparent />
    </sprite>
  );
}

function GridBackground() {
  return (
    <gridHelper
      args={[18, 20, "#2f70d5", "#14243d"]}
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, -1.9, 0]}
    >
      <meshBasicMaterial transparent opacity={0.45} />
    </gridHelper>
  );
}

function CodeScreen() {
  const canvasRef = useRef();
  const textureRef = useRef();
  const meshRef = useRef();

  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");
    const texture = new THREE.CanvasTexture(canvas);
    texture.encoding = THREE.sRGBEncoding;
    canvasRef.current = canvas;
    textureRef.current = texture;
    return texture;
  }, []);

  const drawCode = useMemo(() => {
    let offset = 0;
    let lastUpdate = 0;

    return (elapsed) => {
      if (elapsed - lastUpdate > 0.35) { // Plus lent
        offset = (offset + 1) % codeLines.length;
        lastUpdate = elapsed;

        const ctx = canvasRef.current.getContext("2d");
        ctx.clearRect(0, 0, 512, 512);
        ctx.fillStyle = "rgba(10, 14, 34, 0.96)";
        ctx.fillRect(0, 0, 512, 512);

        ctx.fillStyle = "rgba(33, 115, 244, 0.12)";
        ctx.fillRect(24, 24, 464, 448);

        ctx.fillStyle = "#6df2a0";
        ctx.font = "700 18px 'Courier New', monospace";
        ctx.fillText("$ npm run dev", 40, 56);

        ctx.fillStyle = "#7cc7ff";
        ctx.font = "16px 'Courier New', monospace";
        const visibleLines = 11;
        for (let i = 0; i < visibleLines; i += 1) {
          const line = codeLines[(offset + i) % codeLines.length];
          const text = i === 0 ? `> ${line}` : `  ${line}`;
          ctx.fillText(text, 40, 94 + i * 28);
        }

        for (let y = 76; y < 520; y += 48) {
          ctx.fillStyle = "rgba(34, 182, 255, 0.06)";
          ctx.fillRect(34, y, 442, 1);
        }

        textureRef.current.needsUpdate = true;
      }
    };
  }, []);

  useFrame((state) => {
    drawCode(state.clock.elapsedTime);
    if (meshRef.current) {
      meshRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.4) * 0.03; // Plus lent
    }
  });

  return (
    <mesh ref={meshRef} position={[-3.3, 1.2, -1.5]} rotation={[-0.18, 0.52, -0.08]}>
      <planeGeometry args={[2.2, 2.2]} />
      <meshBasicMaterial map={texture} transparent opacity={0.96} side={THREE.DoubleSide} />
    </mesh>
  );
}

function ServerBlock() {
  const ledGroupRef = useRef();

  useFrame((state) => {
    if (ledGroupRef.current) {
      ledGroupRef.current.children.forEach((led, index) => {
        led.material.opacity = 0.7 + Math.sin(state.clock.elapsedTime * 1.2 + index) * 0.18; // Plus lent
      });
    }
  });

  return (
    <group position={[2.6, 0.9, -1.6]} rotation={[0, -0.44, 0]}>
      <Box args={[1.1, 2.2, 0.7]} position={[0, 0, 0]}>
        <meshStandardMaterial color="#0f1f33" metalness={0.76} roughness={0.26} />
      </Box>

      <group ref={ledGroupRef}>
        {Array.from({ length: 5 }, (_, i) => {
          const colors = ["#39ffb5", "#39b9ff", "#8a7bff"];
          return (
            <Plane
              key={i}
              args={[0.75, 0.16]}
              position={[0, 0.8 - i * 0.45, 0.36]}
            >
              <meshStandardMaterial
                color={colors[i % colors.length]}
                emissive={colors[i % colors.length]}
                emissiveIntensity={0.3}
                transparent
                opacity={0.95}
              />
            </Plane>
          );
        })}
      </group>

      <Plane args={[0.35, 0.35]} position={[0, -0.85, 0.36]}>
        <meshStandardMaterial
          color="#3fd4ff"
          emissive="#3fd4ff"
          emissiveIntensity={0.18}
          transparent
          opacity={0.85}
        />
      </Plane>
    </group>
  );
}

function DatabaseNode() {
  const flowDotsRef = useRef();

  useFrame((state) => {
    if (flowDotsRef.current) {
      flowDotsRef.current.children.forEach((dot, index) => {
        dot.position.z = 0.95 + Math.sin(state.clock.elapsedTime * 0.8 + index) * 0.1; // Plus lent
      });
    }
  });

  return (
    <group position={[-1.5, -0.55, 1.9]} rotation={[0.05, 0.35, 0]}>
      <mesh>
        <cylinderGeometry args={[0.9, 0.9, 0.7, 32, 1, true]} />
        <meshStandardMaterial
          color="#081328"
          metalness={0.34}
          roughness={0.24}
          side={THREE.DoubleSide}
        />
      </mesh>

      <Torus args={[0.95, 0.05, 16, 64]} rotation={[Math.PI / 2, 0, 0]}>
        <meshStandardMaterial
          color="#35e6ff"
          emissive="#35e6ff"
          emissiveIntensity={0.28}
          metalness={0.2}
          roughness={0.1}
        />
      </Torus>

      <group ref={flowDotsRef}>
        {Array.from({ length: 6 }, (_, i) => (
          <Sphere key={i} args={[0.05, 8, 8]} position={[0, -0.24 + i * 0.1, 0.95]}>
            <meshStandardMaterial
              color="#8bf8d4"
              emissive="#8bf8d4"
              emissiveIntensity={0.5}
            />
          </Sphere>
        ))}
      </group>
    </group>
  );
}

function ConnectionCurve({ start, end, height = 0.9, color = "#4fdcff" }) {
  const points = useMemo(() => {
    const mid = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5);
    mid.y += height;
    const curve = new THREE.CatmullRomCurve3([start.clone(), mid, end.clone()]);
    return curve.getPoints(60);
  }, [start, end, height]);

  return (
    <Line points={points} color={color} transparent opacity={0.6} />
  );
}

function PulseDot({ curve, speed = 0.05, offset = 0, color = "#72e2ff" }) {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current && curve) {
      const t = (state.clock.elapsedTime * speed + offset) % 1;
      const point = curve.getPoint(t);
      meshRef.current.position.copy(point);
    }
  });

  return (
    <Sphere ref={meshRef} args={[0.045, 8, 8]}>
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.9}
        transparent
        opacity={0.95}
      />
    </Sphere>
  );
}

function NetworkParticles() {
  const pointsRef = useRef();

  const { positions, count } = useMemo(() => {
    const count = 120;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 1] = Math.random() * 2.2 - 0.7;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return { positions, count };
  }, []);

  useFrame((state) => {
    if (pointsRef.current) {
      const posArray = pointsRef.current.geometry.attributes.position.array;
      for (let i = 0; i < posArray.length / 3; i += 1) {
        posArray[i * 3 + 1] += Math.sin(state.clock.elapsedTime * 0.5 + i) * 0.0005; // Plus lent
        if (posArray[i * 3 + 1] > 1.8) posArray[i * 3 + 1] = -0.8;
      }
      pointsRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <Points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial color="#44c6ff" size={0.05} transparent opacity={0.65} />
    </Points>
  );
}

function SceneContent() {
  const worldRef = useRef();
  const pulseLightRef = useRef();

  useFrame((state) => {
    if (worldRef.current) {
      worldRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.08) * 0.18; // Plus lent
      worldRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.12) * 0.03; // Plus lent
    }
    if (pulseLightRef.current) {
      pulseLightRef.current.intensity = 0.35 + Math.sin(state.clock.elapsedTime * 1.8) * 0.1; // Plus lent
    }
  });

  const connections = [
    { start: new THREE.Vector3(-3.3, 1.2, -1.5), end: new THREE.Vector3(2.6, 0.9, -1.6) },
    { start: new THREE.Vector3(2.6, 0.9, -1.6), end: new THREE.Vector3(-1.5, -0.55, 1.9), height: 0.8 },
    { start: new THREE.Vector3(-3.3, 1.2, -1.5), end: new THREE.Vector3(0.7, 1.7, 1.8), height: 0.95 },
    { start: new THREE.Vector3(0.7, 1.7, 1.8), end: new THREE.Vector3(-1.5, -0.55, 1.9), height: 0.95 },
  ];

  return (
    <group ref={worldRef}>
      <GridBackground />
      <CodeScreen />
      <ServerBlock />
      <DatabaseNode />

      {techBadges.map((badge, index) => {
        const radius = 3.8;
        const angle = (index / techBadges.length) * Math.PI * 2;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        const y = 1.05 + Math.sin(angle * 0.9) * 0.15;
        return (
          <TechSprite
            key={badge.label}
            label={badge.label}
            color={badge.color}
            position={[x, y, z]}
            scale={1.2}
          />
        );
      })}

      {connections.map((conn, index) => (
        <ConnectionCurve
          key={index}
          start={conn.start}
          end={conn.end}
          height={conn.height || 0.9}
          color="#4fdcff"
        />
      ))}

      {connections.map((conn, index) => (
        <PulseDot
          key={`pulse-${index}`}
          curve={new THREE.CatmullRomCurve3([
            conn.start.clone(),
            new THREE.Vector3().addVectors(conn.start, conn.end).multiplyScalar(0.5).setY(
              conn.start.y + (conn.height || 0.9)
            ),
            conn.end.clone()
          ])}
          speed={0.04 + index * 0.02} // Plus lent
          offset={index * 0.18}
          color="#72e2ff"
        />
      ))}

      <NetworkParticles />

      <pointLight
        ref={pulseLightRef}
        position={[-1.6, 0.6, 1.8]}
        color="#2bd4ff"
        intensity={0.36}
        distance={12}
        decay={2}
      />
    </group>
  );
}

export default function BackgroundFullStack() {
  return (
    <div className="background-fullstack-root" aria-hidden="true">
      <div className="background-console-panel">
        <div className="background-console-title">Console</div>
        <div className="background-console-lines">
          {consoleCommands.map((line, index) => (
            <span key={index} style={{ animationDelay: `${index * 0.26}s` }}>
              {line}
            </span>
          ))}
        </div>
      </div>
      <Canvas
        camera={{ position: [0, 1.75, 9.3], fov: 45 }}
        gl={{
          antialias: true,
          alpha: true,
          outputEncoding: THREE.sRGBEncoding,
        }}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          opacity: 0.96,
        }}
        onCreated={({ gl, scene }) => {
          gl.setClearColor("#05060a", 0);
          scene.fog = new THREE.FogExp2("#020510", 0.015);
        }}
      >
        <ambientLight color="#6a95c8" intensity={0.5} />
        <directionalLight color="#b7d7ff" intensity={0.75} position={[5, 5, 5]} />
        <SceneContent />
      </Canvas>
      <style>{`
        .background-fullstack-root {
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: -1;
          overflow: hidden;
          background: radial-gradient(circle at 25% 20%, rgba(37, 135, 255, 0.16), transparent 18%),
            radial-gradient(circle at 80% 15%, rgba(61, 225, 255, 0.1), transparent 18%),
            linear-gradient(180deg, #02050f 0%, #04070f 48%, #02040c 100%);
        }

        .background-console-panel {
          position: absolute;
          left: 2rem;
          top: 2rem;
          max-width: 340px;
          padding: 1rem 1.2rem;
          border: 1px solid rgba(74, 190, 255, 0.2);
          background: rgba(6, 12, 24, 0.78);
          box-shadow: 0 0 60px rgba(28, 108, 190, 0.14);
          backdrop-filter: blur(12px);
          border-radius: 22px;
          color: #d3f7ff;
          font-family: "DM Mono", "Courier New", monospace;
          letter-spacing: 0.02em;
          pointer-events: none;
        }

        .background-console-title {
          display: inline-flex;
          align-items: center;
          gap: 0.55rem;
          margin-bottom: 1rem;
          font-size: 0.94rem;
          font-weight: 700;
          text-transform: uppercase;
          color: #8ef8ff;
        }

        .background-console-title::before {
          content: "●";
          color: #3cd4ff;
          font-size: 1.1rem;
          line-height: 0;
        }

        .background-console-lines {
          display: grid;
          gap: 0.55rem;
          font-size: 0.92rem;
          line-height: 1.55;
          opacity: 0.95;
        }

        .background-console-lines span {
          display: block;
          opacity: 0;
          animation: fadeInUp 1.1s ease forwards;
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 1000px) {
          .background-console-panel {
            left: 1rem;
            top: 1rem;
            max-width: 280px;
            padding: 0.85rem 0.95rem;
          }
        }

        @media (max-width: 640px) {
          .background-console-panel {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}
