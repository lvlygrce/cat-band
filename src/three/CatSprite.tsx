import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { makeCatTexture } from '../cat/CatTexture';
import type { CatConfig } from '../store/gameStore';
import type { RoleId } from '../data/roles';

interface Props {
  cat: CatConfig;
  role?: RoleId;
  showInstrument?: boolean;
  position?: [number, number, number];
  scale?: number;
  beatPhase?: number;
  bobAmount?: number;
  isPlaying?: boolean;
}

export function CatSprite({
  cat,
  role,
  showInstrument = false,
  position = [0, 0, 0],
  scale = 1.6,
  beatPhase = 0,
  bobAmount = 0.18,
  isPlaying = false,
}: Props) {
  const ref = useRef<THREE.Sprite>(null);

  const texture = useMemo(
    () => makeCatTexture(cat, { role, showInstrument }),
    [cat, role, showInstrument]
  );

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    if (isPlaying) {
      const bob = Math.abs(Math.sin(t * 4 + beatPhase)) * bobAmount;
      ref.current.position.y = position[1] + bob;
      ref.current.rotation.z = Math.sin(t * 2 + beatPhase) * 0.04;
    } else {
      const idle = Math.sin(t * 1.4 + beatPhase) * 0.03;
      ref.current.position.y = position[1] + idle;
      ref.current.rotation.z = 0;
    }
  });

  return (
    <sprite ref={ref} position={position} scale={[scale, scale, 1]}>
      <spriteMaterial map={texture} transparent depthTest={false} />
    </sprite>
  );
}
