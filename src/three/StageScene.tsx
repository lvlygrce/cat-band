import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { CatSprite } from './CatSprite';
import type { CatConfig, Member } from '../store/gameStore';
import { VIBES, type VibeId } from '../data/vibes';
import { GENRES, type GenreId } from '../data/genres';

interface StageProps {
  player: CatConfig;
  members: Member[];
  genre: GenreId;
  vibe: VibeId;
  isPlaying: boolean;
  beatRef: React.MutableRefObject<number>;
}

function Backdrop({ vibe, genre }: { vibe: VibeId; genre: GenreId }) {
  const v = VIBES[vibe];
  const g = GENRES[genre];

  const colors = useMemo(() => {
    const c1 = new THREE.Color(v.bgColor);
    const c2 = new THREE.Color(g.accent);
    return { c1, c2 };
  }, [v.bgColor, g.accent]);

  return (
    <mesh position={[0, 0, -2]}>
      <planeGeometry args={[20, 12]} />
      <shaderMaterial
        uniforms={{
          c1: { value: colors.c1 },
          c2: { value: colors.c2 },
        }}
        vertexShader={`
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `}
        fragmentShader={`
          varying vec2 vUv;
          uniform vec3 c1;
          uniform vec3 c2;
          void main() {
            vec3 col = mix(c1, c2 * 0.4 + c1 * 0.6, smoothstep(0.0, 1.0, vUv.y));
            gl_FragColor = vec4(col, 1.0);
          }
        `}
      />
    </mesh>
  );
}

function StageFloor({ accent }: { accent: string }) {
  return (
    <>
      <mesh position={[0, -2.2, -1]}>
        <planeGeometry args={[20, 2]} />
        <meshBasicMaterial color={'#1a1424'} />
      </mesh>
      <mesh position={[0, -1.3, -0.5]}>
        <planeGeometry args={[20, 0.08]} />
        <meshBasicMaterial color={accent} />
      </mesh>
    </>
  );
}

function Footlight({
  position,
  color,
  beatRef,
  phase,
  isPlaying,
}: {
  position: [number, number, number];
  color: string;
  beatRef: React.MutableRefObject<number>;
  phase: number;
  isPlaying: boolean;
}) {
  const ref = useRef<THREE.Mesh>(null);
  const matRef = useRef<THREE.MeshBasicMaterial>(null);

  useFrame((state) => {
    if (!ref.current || !matRef.current) return;
    const t = state.clock.getElapsedTime();
    const pulse = isPlaying
      ? 0.4 + Math.abs(Math.sin((beatRef.current + phase) * Math.PI)) * 0.6
      : 0.3 + Math.sin(t * 1.5 + phase) * 0.1;
    matRef.current.opacity = pulse;
    ref.current.scale.x = 1 + pulse * 0.15;
    ref.current.scale.y = 1 + pulse * 0.1;
  });

  return (
    <mesh ref={ref} position={position}>
      <circleGeometry args={[0.5, 24]} />
      <meshBasicMaterial ref={matRef} color={color} transparent opacity={0.5} />
    </mesh>
  );
}

function Confetti({ accent, isPlaying }: { accent: string; isPlaying: boolean }) {
  const ref = useRef<THREE.Points>(null);
  const count = 80;

  const { positions, velocities, colors } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const palette = [
      new THREE.Color('#f3c945'),
      new THREE.Color('#e76aa3'),
      new THREE.Color('#3ec27b'),
      new THREE.Color('#9a5be0'),
      new THREE.Color(accent),
    ];
    for (let i = 0; i < count; i++) {
      positions[i * 3 + 0] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 1] = 4 + Math.random() * 3;
      positions[i * 3 + 2] = 0;
      velocities[i * 3 + 0] = (Math.random() - 0.5) * 0.4;
      velocities[i * 3 + 1] = -0.4 - Math.random() * 0.5;
      velocities[i * 3 + 2] = 0;
      const c = palette[i % palette.length];
      colors[i * 3 + 0] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    return { positions, velocities, colors };
  }, [accent]);

  useFrame((_, delta) => {
    if (!ref.current || !isPlaying) return;
    const geom = ref.current.geometry as THREE.BufferGeometry;
    const pos = geom.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < count; i++) {
      let y = pos.getY(i) + velocities[i * 3 + 1] * delta;
      let x = pos.getX(i) + velocities[i * 3 + 0] * delta;
      if (y < -3) {
        y = 4 + Math.random() * 2;
        x = (Math.random() - 0.5) * 12;
      }
      pos.setX(i, x);
      pos.setY(i, y);
    }
    pos.needsUpdate = true;
  });

  if (!isPlaying) return null;

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.18} vertexColors transparent opacity={0.95} />
    </points>
  );
}

function StageContent({ player, members, genre, vibe, isPlaying, beatRef }: StageProps) {
  const v = VIBES[vibe];
  const g = GENRES[genre];

  const allCats: { cat: CatConfig; role?: import('../data/roles').RoleId; key: string }[] = [
    { cat: player, role: 'vocals', key: 'player' },
    ...members.map((m) => ({ cat: m.cat, role: m.role, key: m.id })),
  ];

  const positions: [number, number, number][] = useMemo(() => {
    const n = allCats.length;
    const spread = Math.min(2.2, 5 / Math.max(n, 1));
    const startX = -((n - 1) * spread) / 2;
    return allCats.map((_, i) => [startX + i * spread, -0.4, 0]);
  }, [allCats.length]);

  return (
    <>
      <Backdrop vibe={vibe} genre={genre} />
      <StageFloor accent={g.accent} />
      <Footlight position={[-3.5, -1.6, 0]} color={v.lightColor} beatRef={beatRef} phase={0} isPlaying={isPlaying} />
      <Footlight position={[-1.5, -1.7, 0]} color={g.accent} beatRef={beatRef} phase={0.25} isPlaying={isPlaying} />
      <Footlight position={[1.5, -1.7, 0]} color={v.lightColor} beatRef={beatRef} phase={0.5} isPlaying={isPlaying} />
      <Footlight position={[3.5, -1.6, 0]} color={g.accent} beatRef={beatRef} phase={0.75} isPlaying={isPlaying} />

      {allCats.map((c, i) => (
        <CatSprite
          key={c.key}
          cat={c.cat}
          role={c.role}
          showInstrument
          position={positions[i]}
          scale={1.7}
          beatPhase={i * 0.7}
          isPlaying={isPlaying}
        />
      ))}

      <Confetti accent={g.accent} isPlaying={isPlaying} />
    </>
  );
}

export function StageScene(props: StageProps) {
  return (
    <div style={{ width: '100%', height: '100%', borderRadius: 16, overflow: 'hidden' }}>
      <Canvas orthographic camera={{ zoom: 70, position: [0, 0, 5] }}>
        <ambientLight intensity={1} />
        <StageContent {...props} />
      </Canvas>
    </div>
  );
}
