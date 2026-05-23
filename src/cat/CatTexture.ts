import * as THREE from 'three';
import type { CatConfig } from '../store/gameStore';
import type { RoleId } from '../data/roles';

export const CAT_TEXTURE_SIZE = 256;

function shade(hex: string, amount: number): string {
  const c = hex.replace('#', '');
  const r = parseInt(c.slice(0, 2), 16);
  const g = parseInt(c.slice(2, 4), 16);
  const b = parseInt(c.slice(4, 6), 16);
  const adj = (v: number) =>
    Math.max(0, Math.min(255, Math.round(v + amount * 255)));
  return `rgb(${adj(r)}, ${adj(g)}, ${adj(b)})`;
}

function drawBody(ctx: CanvasRenderingContext2D, cat: CatConfig) {
  const cx = CAT_TEXTURE_SIZE / 2;
  const cy = CAT_TEXTURE_SIZE / 2 + 20;

  // Body (rounded blob below head)
  ctx.fillStyle = cat.furColor;
  ctx.beginPath();
  ctx.ellipse(cx, cy + 60, 60, 50, 0, 0, Math.PI * 2);
  ctx.fill();

  // Head (round)
  ctx.beginPath();
  ctx.arc(cx, cy, 60, 0, Math.PI * 2);
  ctx.fill();

  // Ears (triangles)
  ctx.beginPath();
  ctx.moveTo(cx - 50, cy - 30);
  ctx.lineTo(cx - 35, cy - 75);
  ctx.lineTo(cx - 15, cy - 38);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(cx + 50, cy - 30);
  ctx.lineTo(cx + 35, cy - 75);
  ctx.lineTo(cx + 15, cy - 38);
  ctx.closePath();
  ctx.fill();

  // Inner ears
  ctx.fillStyle = shade(cat.furColor, -0.05);
  ctx.beginPath();
  ctx.moveTo(cx - 42, cy - 38);
  ctx.lineTo(cx - 35, cy - 62);
  ctx.lineTo(cx - 25, cy - 42);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(cx + 42, cy - 38);
  ctx.lineTo(cx + 35, cy - 62);
  ctx.lineTo(cx + 25, cy - 42);
  ctx.closePath();
  ctx.fill();
}

function drawPattern(ctx: CanvasRenderingContext2D, cat: CatConfig) {
  const cx = CAT_TEXTURE_SIZE / 2;
  const cy = CAT_TEXTURE_SIZE / 2 + 20;

  ctx.save();
  // Clip to head + body
  ctx.beginPath();
  ctx.arc(cx, cy, 60, 0, Math.PI * 2);
  ctx.ellipse(cx, cy + 60, 60, 50, 0, 0, Math.PI * 2);
  ctx.clip();

  switch (cat.pattern) {
    case 'tabby': {
      ctx.strokeStyle = shade(cat.furColor, -0.18);
      ctx.lineWidth = 4;
      for (let i = -3; i < 4; i++) {
        ctx.beginPath();
        ctx.moveTo(cx - 60, cy - 30 + i * 14);
        ctx.quadraticCurveTo(cx, cy - 35 + i * 14, cx + 60, cy - 30 + i * 14);
        ctx.stroke();
      }
      break;
    }
    case 'tuxedo': {
      ctx.fillStyle = '#fbfaf6';
      ctx.beginPath();
      ctx.ellipse(cx, cy + 25, 30, 40, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(cx - 20, cy + 5);
      ctx.lineTo(cx, cy + 28);
      ctx.lineTo(cx + 20, cy + 5);
      ctx.lineTo(cx + 10, cy + 50);
      ctx.lineTo(cx - 10, cy + 50);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case 'calico': {
      ctx.fillStyle = '#fbfaf6';
      ctx.beginPath();
      ctx.ellipse(cx - 30, cy + 70, 25, 18, -0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = shade(cat.furColor, -0.25);
      ctx.beginPath();
      ctx.ellipse(cx + 25, cy - 10, 18, 14, 0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(cx + 15, cy + 75, 22, 16, 0.2, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'spotted': {
      ctx.fillStyle = shade(cat.furColor, -0.2);
      const spots: [number, number][] = [
        [-25, -10], [20, 5], [-10, 30], [30, 50], [-30, 60], [0, 80], [25, 75],
      ];
      for (const [dx, dy] of spots) {
        ctx.beginPath();
        ctx.arc(cx + dx, cy + dy, 7, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
    case 'solid':
    default:
      break;
  }
  ctx.restore();
}

function drawFace(ctx: CanvasRenderingContext2D, cat: CatConfig) {
  const cx = CAT_TEXTURE_SIZE / 2;
  const cy = CAT_TEXTURE_SIZE / 2 + 20;

  // Cheek blush
  ctx.fillStyle = 'rgba(240, 150, 170, 0.45)';
  ctx.beginPath();
  ctx.arc(cx - 28, cy + 15, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(cx + 28, cy + 15, 9, 0, Math.PI * 2);
  ctx.fill();

  // Eyes (white)
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.ellipse(cx - 18, cy - 5, 9, 11, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(cx + 18, cy - 5, 9, 11, 0, 0, Math.PI * 2);
  ctx.fill();

  // Iris
  ctx.fillStyle = cat.eyeColor;
  ctx.beginPath();
  ctx.ellipse(cx - 18, cy - 3, 6, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(cx + 18, cy - 3, 6, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  // Pupils
  ctx.fillStyle = '#1a1424';
  ctx.beginPath();
  ctx.ellipse(cx - 18, cy - 2, 2, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(cx + 18, cy - 2, 2, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  // Eye sparkle
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(cx - 20, cy - 6, 1.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(cx + 16, cy - 6, 1.5, 0, Math.PI * 2);
  ctx.fill();

  // Nose
  ctx.fillStyle = '#e76aa3';
  ctx.beginPath();
  ctx.moveTo(cx, cy + 12);
  ctx.lineTo(cx - 5, cy + 6);
  ctx.lineTo(cx + 5, cy + 6);
  ctx.closePath();
  ctx.fill();

  // Mouth
  ctx.strokeStyle = '#2b2440';
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx, cy + 12);
  ctx.lineTo(cx, cy + 18);
  ctx.moveTo(cx, cy + 18);
  ctx.quadraticCurveTo(cx - 6, cy + 24, cx - 10, cy + 20);
  ctx.moveTo(cx, cy + 18);
  ctx.quadraticCurveTo(cx + 6, cy + 24, cx + 10, cy + 20);
  ctx.stroke();

  // Whiskers
  ctx.strokeStyle = 'rgba(40, 30, 50, 0.6)';
  ctx.lineWidth = 1.2;
  for (let i = 0; i < 3; i++) {
    const y = cy + 14 + i * 4;
    ctx.beginPath();
    ctx.moveTo(cx - 12, y);
    ctx.lineTo(cx - 32, y - 2 + i);
    ctx.moveTo(cx + 12, y);
    ctx.lineTo(cx + 32, y - 2 + i);
    ctx.stroke();
  }
}

function drawAccessory(ctx: CanvasRenderingContext2D, cat: CatConfig) {
  const cx = CAT_TEXTURE_SIZE / 2;
  const cy = CAT_TEXTURE_SIZE / 2 + 20;
  const color = cat.accessoryColor;

  switch (cat.accessory) {
    case 'glasses': {
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(cx - 18, cy - 3, 11, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx + 18, cy - 3, 11, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx - 7, cy - 3);
      ctx.lineTo(cx + 7, cy - 3);
      ctx.stroke();
      break;
    }
    case 'sunglasses': {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.ellipse(cx - 18, cy - 3, 13, 9, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(cx + 18, cy - 3, 13, 9, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.globalAlpha = 0.3;
      ctx.beginPath();
      ctx.ellipse(cx - 21, cy - 5, 4, 2, -0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(cx + 15, cy - 5, 4, 2, -0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
      break;
    }
    case 'bowtie': {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(cx, cy + 50);
      ctx.lineTo(cx - 18, cy + 42);
      ctx.lineTo(cx - 18, cy + 60);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(cx, cy + 50);
      ctx.lineTo(cx + 18, cy + 42);
      ctx.lineTo(cx + 18, cy + 60);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cx, cy + 50, 4, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'scarf': {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.ellipse(cx, cy + 50, 35, 10, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(cx + 18, cy + 50, 8, 25);
      ctx.fillStyle = shade(color, -0.1);
      ctx.fillRect(cx + 18, cy + 60, 8, 4);
      ctx.fillRect(cx + 18, cy + 68, 8, 4);
      break;
    }
    case 'collar': {
      ctx.strokeStyle = color;
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.ellipse(cx, cy + 50, 32, 8, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#f3c945';
      ctx.beginPath();
      ctx.arc(cx, cy + 58, 5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'monocle': {
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(cx + 18, cy - 3, 13, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx + 18, cy + 10);
      ctx.lineTo(cx + 22, cy + 35);
      ctx.stroke();
      break;
    }
    case 'none':
    default:
      break;
  }
}

function drawHat(ctx: CanvasRenderingContext2D, cat: CatConfig) {
  const cx = CAT_TEXTURE_SIZE / 2;
  const cy = CAT_TEXTURE_SIZE / 2 + 20;
  const color = cat.hatColor;

  switch (cat.hat) {
    case 'beret': {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.ellipse(cx, cy - 60, 42, 14, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(cx, cy - 66, 36, 10, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = shade(color, -0.15);
      ctx.beginPath();
      ctx.arc(cx + 18, cy - 72, 4, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'topHat': {
      ctx.fillStyle = color;
      ctx.fillRect(cx - 22, cy - 95, 44, 35);
      ctx.beginPath();
      ctx.ellipse(cx, cy - 60, 38, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = shade(color, 0.15);
      ctx.fillRect(cx - 22, cy - 70, 44, 4);
      break;
    }
    case 'beanie': {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(cx, cy - 55, 38, Math.PI, 0);
      ctx.fill();
      ctx.fillRect(cx - 38, cy - 55, 76, 8);
      ctx.fillStyle = shade(color, 0.12);
      ctx.fillRect(cx - 38, cy - 51, 76, 3);
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(cx, cy - 92, 7, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'cowboy': {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.ellipse(cx, cy - 55, 55, 10, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(cx - 24, cy - 60);
      ctx.quadraticCurveTo(cx, cy - 95, cx + 24, cy - 60);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = shade(color, -0.2);
      ctx.fillRect(cx - 24, cy - 60, 48, 3);
      break;
    }
    case 'crown': {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(cx - 36, cy - 55);
      ctx.lineTo(cx - 36, cy - 75);
      ctx.lineTo(cx - 22, cy - 65);
      ctx.lineTo(cx - 12, cy - 82);
      ctx.lineTo(cx, cy - 65);
      ctx.lineTo(cx + 12, cy - 82);
      ctx.lineTo(cx + 22, cy - 65);
      ctx.lineTo(cx + 36, cy - 75);
      ctx.lineTo(cx + 36, cy - 55);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#e76aa3';
      ctx.beginPath();
      ctx.arc(cx, cy - 60, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#3ec27b';
      ctx.beginPath();
      ctx.arc(cx - 20, cy - 60, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cx + 20, cy - 60, 2.5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'headphones': {
      ctx.strokeStyle = color;
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(cx, cy - 30, 56, Math.PI, 0);
      ctx.stroke();
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.ellipse(cx - 56, cy - 22, 10, 14, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(cx + 56, cy - 22, 10, 14, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = shade(color, 0.2);
      ctx.beginPath();
      ctx.ellipse(cx - 56, cy - 22, 5, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(cx + 56, cy - 22, 5, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'bandana': {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(cx - 50, cy - 35);
      ctx.lineTo(cx + 50, cy - 35);
      ctx.lineTo(cx + 45, cy - 50);
      ctx.lineTo(cx - 45, cy - 50);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(cx + 45, cy - 42);
      ctx.lineTo(cx + 65, cy - 30);
      ctx.lineTo(cx + 50, cy - 28);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      for (let i = -2; i <= 2; i++) {
        ctx.beginPath();
        ctx.arc(cx + i * 16, cy - 42, 2, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
    case 'wizard': {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(cx - 40, cy - 55);
      ctx.lineTo(cx + 40, cy - 55);
      ctx.lineTo(cx, cy - 115);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = shade(color, 0.15);
      for (let i = 0; i < 4; i++) {
        const px = cx - 25 + Math.random() * 50;
        const py = cy - 60 - Math.random() * 40;
        ctx.beginPath();
        ctx.arc(px, py, 2, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
    case 'cap': {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(cx, cy - 50, 38, Math.PI, 0);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(cx + 25, cy - 48, 28, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = shade(color, 0.2);
      ctx.beginPath();
      ctx.arc(cx, cy - 80, 4, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'none':
    default:
      break;
  }
}

function drawInstrument(ctx: CanvasRenderingContext2D, role?: RoleId) {
  if (!role) return;
  const cx = CAT_TEXTURE_SIZE / 2;
  const cy = CAT_TEXTURE_SIZE / 2 + 20;

  switch (role) {
    case 'vocals': {
      ctx.fillStyle = '#2b2440';
      ctx.fillRect(cx + 30, cy + 40, 4, 35);
      ctx.beginPath();
      ctx.arc(cx + 32, cy + 38, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#999';
      ctx.beginPath();
      ctx.arc(cx + 32, cy + 38, 6, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'leadGuitar': {
      ctx.fillStyle = '#e89a5c';
      ctx.beginPath();
      ctx.ellipse(cx + 35, cy + 70, 22, 16, 0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#2b2440';
      ctx.fillRect(cx - 5, cy + 50, 35, 4);
      ctx.fillStyle = '#f3c945';
      ctx.fillRect(cx - 12, cy + 48, 8, 8);
      break;
    }
    case 'bass': {
      ctx.fillStyle = '#8a5a3b';
      ctx.beginPath();
      ctx.ellipse(cx + 35, cy + 70, 26, 18, 0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#2b2440';
      ctx.fillRect(cx - 8, cy + 50, 40, 5);
      break;
    }
    case 'drums': {
      ctx.fillStyle = '#fbfaf6';
      ctx.beginPath();
      ctx.ellipse(cx, cy + 90, 50, 12, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#e74c5b';
      ctx.fillRect(cx - 50, cy + 88, 100, 20);
      ctx.fillStyle = '#fbfaf6';
      ctx.beginPath();
      ctx.ellipse(cx, cy + 110, 50, 10, 0, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'keys':
    case 'synth': {
      ctx.fillStyle = '#fbfaf6';
      ctx.fillRect(cx - 35, cy + 65, 70, 18);
      ctx.fillStyle = '#1a1424';
      for (let i = 0; i < 5; i++) {
        ctx.fillRect(cx - 30 + i * 14, cy + 65, 6, 10);
      }
      break;
    }
    case 'sax': {
      ctx.strokeStyle = '#f3c945';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(cx + 15, cy + 40);
      ctx.lineTo(cx + 30, cy + 70);
      ctx.quadraticCurveTo(cx + 35, cy + 90, cx + 15, cy + 95);
      ctx.stroke();
      ctx.fillStyle = '#f3c945';
      ctx.beginPath();
      ctx.arc(cx + 13, cy + 95, 8, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
  }
}

export function drawCatToCanvas(
  canvas: HTMLCanvasElement,
  cat: CatConfig,
  options?: { role?: RoleId; showInstrument?: boolean }
) {
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, CAT_TEXTURE_SIZE, CAT_TEXTURE_SIZE);

  drawBody(ctx, cat);
  drawPattern(ctx, cat);
  drawFace(ctx, cat);
  drawAccessory(ctx, cat);
  drawHat(ctx, cat);
  if (options?.showInstrument) {
    drawInstrument(ctx, options.role);
  }
}

export function makeCatTexture(
  cat: CatConfig,
  options?: { role?: RoleId; showInstrument?: boolean }
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = CAT_TEXTURE_SIZE;
  canvas.height = CAT_TEXTURE_SIZE;
  drawCatToCanvas(canvas, cat, options);
  const tex = new THREE.CanvasTexture(canvas);
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}
