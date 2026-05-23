import { useEffect, useRef } from 'react';
import type { CatConfig } from '../store/gameStore';
import type { RoleId } from '../data/roles';
import { drawCatToCanvas, CAT_TEXTURE_SIZE } from './CatTexture';

interface Props {
  cat: CatConfig;
  size?: number;
  role?: RoleId;
  showInstrument?: boolean;
  className?: string;
}

export function CatPortrait({
  cat,
  size = 160,
  role,
  showInstrument,
  className,
}: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    drawCatToCanvas(ref.current, cat, { role, showInstrument });
  }, [cat, role, showInstrument]);

  return (
    <canvas
      ref={ref}
      width={CAT_TEXTURE_SIZE}
      height={CAT_TEXTURE_SIZE}
      style={{ width: size, height: size, imageRendering: 'auto' }}
      className={className}
    />
  );
}
