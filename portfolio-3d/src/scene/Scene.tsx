import { useEffect, useMemo, useRef, useState } from 'react';
import type { MutableRefObject } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Html, Line } from '@react-three/drei';
import * as THREE from 'three';
import { sections } from '../data/portfolio';
import type { SectionId } from '../data/portfolio';

/**
 * THE DOSSIER GRAPH
 * ─────────────────
 * One connected world along a twisted path. Every section is a node in an
 * investigation graph. Thick hubs are the sections, thin branches are the
 * evidence around them, and bright pulses travel the chain like data in a
 * dossier. Scroll moves the camera along the same path. Click a node to jump
 * to its section.
 */

const ACCENTS = ['#2bffa3', '#57e6ff', '#ffb454', '#ff6b9d'];

const NODE_POSITIONS = [
  new THREE.Vector3(0, 1.1, 0), // ORIGIN
  new THREE.Vector3(-3.1, 2.2, -9), // SUBJECT
  new THREE.Vector3(3.2, 0.8, -18), // CASE FILES
  new THREE.Vector3(-2.9, 2.4, -27), // ARSENAL
  new THREE.Vector3(3.1, 1.6, -36), // TIMELINE
  new THREE.Vector3(0, 1.0, -45), // CHANNEL
];

const CAM_OFFSETS = [
  new THREE.Vector3(0.0, 1.4, 10.8),
  new THREE.Vector3(4.8, 2.0, 9.0),
  new THREE.Vector3(-4.8, 1.2, 9.2),
  new THREE.Vector3(4.4, 2.4, 9.0),
  new THREE.Vector3(-4.4, 1.6, 9.2),
  new THREE.Vector3(0.0, 1.6, 10.4),
];

const LOOK_OFFSETS = [
  new THREE.Vector3(-2.0, 0.1, 0),
  new THREE.Vector3(0.0, 0.0, -1.4),
  new THREE.Vector3(0.0, 0.0, -1.4),
  new THREE.Vector3(0.0, 0.0, -1.4),
  new THREE.Vector3(0.0, 0.0, -1.4),
  new THREE.Vector3(0.0, 0.0, 0.4),
];

const CAM_POINTS = NODE_POSITIONS.map((n, i) => n.clone().add(CAM_OFFSETS[i]));
const LOOK_POINTS = NODE_POSITIONS.map((n, i) => n.clone().add(LOOK_OFFSETS[i]));
const CAM_CURVE = new THREE.CatmullRomCurve3(CAM_POINTS, false, 'catmullrom', 0.4);
const LOOK_CURVE = new THREE.CatmullRomCurve3(LOOK_POINTS, false, 'catmullrom', 0.4);
const NODE_CURVE = new THREE.CatmullRomCurve3(NODE_POSITIONS, false, 'catmullrom', 0.5);

const SCALE_TMP = new THREE.Vector3();

/* ───────────────────────── Camera on scroll ───────────────────────── */

/** Reads page scroll without React state, so the camera stays smooth. */
function useScrollProgress() {
  const progress = useRef(0);
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.current = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);
  return progress;
}

function Rig() {
  const { camera, size, pointer } = useThree();
  const progress = useScrollProgress();
  const current = useRef(0);
  const look = useRef(LOOK_POINTS[0].clone());
  const desiredPos = useMemo(() => new THREE.Vector3(), []);
  const desiredLook = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const k = 1 - Math.exp(-dt * 3.4);
    current.current += (progress.current - current.current) * Math.min(1, k * 1.7);
    const t = THREE.MathUtils.clamp(current.current, 0, 1);

    CAM_CURVE.getPointAt(t, desiredPos);
    LOOK_CURVE.getPointAt(t, desiredLook);

    const portrait = size.width / size.height < 0.85;
    if (portrait) {
      desiredPos.x *= 0.15;
      desiredPos.y += 0.8;
      desiredPos.z += 6.2;
      desiredLook.x *= 0.1;
      desiredLook.y -= 2.5;
    }

    desiredPos.x += pointer.x * 0.55;
    desiredPos.y += pointer.y * 0.3;

    camera.position.lerp(desiredPos, k);
    look.current.lerp(desiredLook, k);
    camera.lookAt(look.current);
    camera.rotation.z += Math.sin(state.clock.elapsedTime * 0.14) * 0.006;
  });

  return null;
}

/* ───────────────────────── A graph node ───────────────────────── */

type NodeProps = {
  index: number;
  position: THREE.Vector3;
  name: string;
  sectionLabel: string;
  accent: string;
  scale: number;
  sectionId: SectionId;
  onNavigate: (id: SectionId) => void;
  isOrigin?: boolean;
  portal: MutableRefObject<HTMLElement>;
};

function DossierNode({
  index,
  position,
  name,
  sectionLabel,
  accent,
  scale,
  sectionId,
  onNavigate,
  isOrigin = false,
  portal,
}: NodeProps) {
  const group = useRef<THREE.Group>(null!);
  const core = useRef<THREE.Mesh>(null!);
  const ringA = useRef<THREE.Mesh>(null!);
  const ringB = useRef<THREE.Mesh>(null!);
  const material = useRef<THREE.MeshStandardMaterial>(null!);
  const [hovered, setHovered] = useState(false);

  const originSatellites = useMemo(() => {
    if (!isOrigin) return [];
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < 12; i++) {
      const a = i * 2.399;
      const r = 2.5 + (i % 3) * 0.55;
      pts.push(new THREE.Vector3(Math.cos(a) * r, Math.sin(a * 1.7) * 1.5, Math.sin(a) * r * 0.7));
    }
    return pts;
  }, [isOrigin]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    if (core.current) {
      core.current.rotation.y += dt * 0.32;
      core.current.rotation.x += dt * 0.1;
    }
    if (ringA.current) ringA.current.rotation.z += dt * 0.22;
    if (ringB.current) {
      ringB.current.rotation.x += dt * 0.16;
      ringB.current.rotation.y += dt * 0.1;
    }
    const target = (hovered ? 1.18 : 1 + Math.sin(t * 1.2 + index * 1.3) * 0.025) * scale;
    if (group.current) group.current.scale.lerp(SCALE_TMP.setScalar(target), Math.min(1, dt * 8));
    if (material.current) {
      material.current.emissiveIntensity = THREE.MathUtils.lerp(
        material.current.emissiveIntensity,
        hovered ? 2.8 : 1.35 + Math.sin(t * 1.6 + index) * 0.2,
        Math.min(1, dt * 6),
      );
    }
  });

  const enter = () => {
    setHovered(true);
    document.body.style.cursor = 'pointer';
  };
  const leave = () => {
    setHovered(false);
    document.body.style.cursor = '';
  };

  return (
    <group ref={group} position={position} scale={scale}>
      <mesh ref={core}>
        <icosahedronGeometry args={[0.52, 0]} />
        <meshStandardMaterial
          ref={material}
          color="#081512"
          emissive={accent}
          emissiveIntensity={1.4}
          metalness={0.75}
          roughness={0.22}
          flatShading
        />
      </mesh>

      {/* Inner hot core and wire shell give the node depth. */}
      <mesh>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshBasicMaterial color={accent} toneMapped={false} transparent opacity={0.9} />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[0.68, 0]} />
        <meshBasicMaterial color={accent} wireframe transparent opacity={0.42} toneMapped={false} />
      </mesh>

      <mesh ref={ringA} rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[1.12, 0.011, 8, 72]} />
        <meshBasicMaterial color={accent} transparent opacity={0.6} toneMapped={false} />
      </mesh>
      <mesh ref={ringB} rotation={[0.5, 0.3, 0.9]}>
        <torusGeometry args={[1.48, 0.006, 8, 72]} />
        <meshBasicMaterial color={accent} transparent opacity={0.32} toneMapped={false} />
      </mesh>

      {/* Soft halo */}
      <mesh>
        <sphereGeometry args={[1.05, 24, 24]} />
        <meshBasicMaterial color={accent} transparent opacity={0.05} depthWrite={false} />
      </mesh>

      {/* Larger invisible hit area so touch and mouse are easy. */}
      <mesh
        onClick={(e) => {
          e.stopPropagation();
          onNavigate(sectionId);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          enter();
        }}
        onPointerOut={leave}
      >
        <sphereGeometry args={[1.75, 12, 12]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>

      {isOrigin && (
        <>
          <mesh>
            <icosahedronGeometry args={[2.15, 1]} />
            <meshBasicMaterial color={accent} wireframe transparent opacity={0.11} toneMapped={false} />
          </mesh>
          <mesh rotation={[0.35, 0.2, 0.1]}>
            <torusGeometry args={[2.7, 0.007, 6, 110]} />
            <meshBasicMaterial color={accent} transparent opacity={0.38} toneMapped={false} />
          </mesh>
          {originSatellites.map((s, i) => (
            <group key={i}>
              <Line points={[[0, 0, 0], [s.x, s.y, s.z]]} color={accent} transparent opacity={0.2} lineWidth={1} />
              <mesh position={s}>
                <octahedronGeometry args={[0.05, 0]} />
                <meshBasicMaterial color={i % 3 === 0 ? '#57e6ff' : accent} toneMapped={false} />
              </mesh>
            </group>
          ))}
        </>
      )}

      <pointLight color={accent} intensity={isOrigin ? 14 : 7} distance={isOrigin ? 14 : 8} decay={2} position={[0, 0, 1.4]} />

      {hovered && (
        <Html
          position={[0, isOrigin ? 1.5 : 1.75, 0]}
          center
          portal={portal}
          zIndexRange={[60, 40]}
          style={{ pointerEvents: 'none' }}
        >
          <div className="node-tag">
            <span className="node-tag__dot" style={{ background: accent }} />
            <span className="node-tag__name">{name}</span>
            <span className="node-tag__hint">Click · {sectionLabel}</span>
          </div>
        </Html>
      )}
    </group>
  );
}

/* ───────────────────────── Edges and evidence branches ───────────────────────── */

function Links() {
  const chainPoints = useMemo(() => NODE_CURVE.getPoints(90), []);
  const branches = useMemo(
    () =>
      NODE_POSITIONS.map((p, i) => {
        const list: { node: THREE.Vector3; sat: THREE.Vector3; color: string }[] = [];
        for (let j = 0; j < 4; j++) {
          const a = i * 1.7 + j * 2.1;
          const sat = new THREE.Vector3(
            p.x + Math.cos(a) * (2.5 + (j % 2) * 1.3),
            p.y + Math.sin(a * 1.3) * (0.9 + (j % 3) * 0.55) + 0.4,
            p.z + Math.sin(a) * 2.5,
          );
          list.push({ node: p, sat, color: ACCENTS[(i + j) % ACCENTS.length] });
        }
        return list;
      }),
    [],
  );

  return (
    <group>
      <Line points={chainPoints} color="#2bffa3" transparent opacity={0.42} lineWidth={1.2} toneMapped={false} />
      {NODE_POSITIONS.map((p, i) => (
        <Line
          key={`drop-${i}`}
          points={[
            [p.x, p.y, p.z],
            [p.x, -2.4, p.z],
          ]}
          color={ACCENTS[i % ACCENTS.length]}
          transparent
          opacity={0.16}
          lineWidth={1}
        />
      ))}
      {branches.flatMap((list, i) =>
        list.map((b, j) => (
          <group key={`${i}-${j}`}>
            <Line
              points={[
                [b.node.x, b.node.y, b.node.z],
                [b.sat.x, b.sat.y, b.sat.z],
              ]}
              color={b.color}
              transparent
              opacity={0.24}
              lineWidth={1}
              toneMapped={false}
            />
            <mesh position={b.sat}>
              <octahedronGeometry args={[0.055, 0]} />
              <meshBasicMaterial color={b.color} toneMapped={false} transparent opacity={0.85} />
            </mesh>
          </group>
        )),
      )}
    </group>
  );
}

/* ───────────────────────── Data pulses ───────────────────────── */

function Pulses() {
  const count = 7;
  const refs = useRef<(THREE.Mesh | null)[]>([]);
  const tmp = useMemo(() => new THREE.Vector3(), []);

  useFrame(({ clock }) => {
    refs.current.forEach((m, i) => {
      if (!m) return;
      const t = (clock.elapsedTime * 0.032 + i / count) % 1;
      NODE_CURVE.getPointAt(t, tmp);
      m.position.copy(tmp);
      m.scale.setScalar(0.075 + Math.sin(clock.elapsedTime * 4 + i) * 0.02);
    });
  });

  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <mesh
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
        >
          <sphereGeometry args={[1, 10, 10]} />
          <meshBasicMaterial
            color={i % 2 === 0 ? '#2bffa3' : '#57e6ff'}
            transparent
            opacity={0.95}
            toneMapped={false}
          />
        </mesh>
      ))}
    </>
  );
}

/* ───────────────────────── Radar floor ───────────────────────── */

function GridFloor() {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        uniforms: {
          uA: { value: new THREE.Color('#2bffa3') },
          uB: { value: new THREE.Color('#3a9bd6') },
        },
        vertexShader: /* glsl */ `
          varying vec3 vW;
          void main() {
            vec4 w = modelMatrix * vec4(position, 1.0);
            vW = w.xyz;
            gl_Position = projectionMatrix * viewMatrix * w;
          }
        `,
        fragmentShader: /* glsl */ `
          varying vec3 vW;
          uniform vec3 uA;
          uniform vec3 uB;
          float gridLine(vec2 p, float s) {
            vec2 c = p / s;
            vec2 g = abs(fract(c - 0.5) - 0.5) / fwidth(c);
            return 1.0 - min(min(g.x, g.y), 1.0);
          }
          void main() {
            float fine = gridLine(vW.xz, 2.0);
            float bold = gridLine(vW.xz, 10.0);
            float fade = smoothstep(48.0, 3.0, length(vW.xz - vec2(0.0, -22.0)));
            vec3 col = mix(uA, uB, clamp(abs(vW.x + vW.z * 0.18) / 20.0, 0.0, 1.0));
            float a = (fine * 0.14 + bold * 0.22) * fade;
            if (a < 0.01) discard;
            gl_FragColor = vec4(col, a);
          }
        `,
      }),
    [],
  );

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.4, -22]} material={material}>
      <planeGeometry args={[130, 130]} />
    </mesh>
  );
}

/* ───────────────────────── Drifting dust ───────────────────────── */

function Dust() {
  const ref = useRef<THREE.Points>(null!);
  const geometry = useMemo(() => {
    const n = 200;
    const arr = new Float32Array(n * 3);
    let seed = 7;
    const rnd = () => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };
    for (let i = 0; i < n; i++) {
      arr[i * 3] = (rnd() - 0.5) * 32;
      arr[i * 3 + 1] = rnd() * 10 - 1.5;
      arr[i * 3 + 2] = 6 - rnd() * 64;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(arr, 3));
    return g;
  }, []);

  const material = useMemo(
    () =>
      new THREE.PointsMaterial({
        color: '#7fffd4',
        size: 0.05,
        transparent: true,
        opacity: 0.42,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        sizeAttenuation: true,
      }),
    [],
  );

  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.y = Math.sin(clock.elapsedTime * 0.03) * 0.06;
  });

  return <points ref={ref} geometry={geometry} material={material} />;
}

/* ───────────────────────── Light that follows the camera ───────────────────────── */

function CameraLight() {
  const ref = useRef<THREE.PointLight>(null!);
  const { camera } = useThree();
  useFrame(() => {
    if (ref.current) ref.current.position.copy(camera.position);
  });
  return <pointLight ref={ref} color="#a9ffe4" intensity={22} distance={24} decay={2} />;
}

/* ───────────────────────── Scene root ───────────────────────── */

export default function Scene({
  onNavigate,
  overlay,
}: {
  onNavigate: (id: SectionId) => void;
  overlay: MutableRefObject<HTMLElement>;
}) {
  return (
    <>
      <Canvas
      dpr={[1, 1.6]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      camera={{ position: [0, 2.5, 10.8], fov: 42, near: 0.1, far: 130 }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.05;
      }}
    >
      <fog attach="fog" args={['#030607', 15, 68]} />
      <Rig />
      <ambientLight intensity={0.5} />
      <directionalLight position={[4, 8, 6]} intensity={1.3} color="#c7ffee" />
      <GridFloor />
      <Dust />
      <Links />
      <Pulses />
      {NODE_POSITIONS.map((p, i) => (
        <DossierNode
          key={i}
          index={i}
          position={p}
          name={sections[i].world}
          sectionLabel={sections[i].label}
          accent={ACCENTS[i % ACCENTS.length]}
          scale={i === 0 ? 1.55 : 0.95}
          sectionId={sections[i].id}
          onNavigate={onNavigate}
          isOrigin={i === 0}
          portal={overlay}
        />
      ))}
      <CameraLight />
    </Canvas>
    </>
  );
}
