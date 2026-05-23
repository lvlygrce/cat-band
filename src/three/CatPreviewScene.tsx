import { Canvas } from '@react-three/fiber';
import { CatSprite } from './CatSprite';
import type { CatConfig } from '../store/gameStore';

interface Props {
  cat: CatConfig;
  background?: string;
  height?: number | string;
}

export function CatPreviewScene({ cat, background = '#fef2f4', height = 320 }: Props) {
  return (
    <div style={{ width: '100%', height, borderRadius: 16, overflow: 'hidden', background }}>
      <Canvas orthographic camera={{ zoom: 100, position: [0, 0, 5] }}>
        <ambientLight intensity={1} />
        <CatSprite cat={cat} scale={2.4} position={[0, -0.1, 0]} />
      </Canvas>
    </div>
  );
}
