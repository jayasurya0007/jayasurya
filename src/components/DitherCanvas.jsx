import { useEffect, useRef } from 'react';

const W = 200;
const H = 150;

const VERTS = [
  [-1, -1, -1],
  [1, -1, -1],
  [1, 1, -1],
  [-1, 1, -1],
  [-1, -1, 1],
  [1, -1, 1],
  [1, 1, 1],
  [-1, 1, 1],
];

const EDGES = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 0],
  [4, 5],
  [5, 6],
  [6, 7],
  [7, 4],
  [0, 4],
  [1, 5],
  [2, 6],
  [3, 7],
];

function project([x, y, z], ax, ay, scale) {
  const cosY = Math.cos(ay);
  const sinY = Math.sin(ay);
  const x1 = x * cosY - z * sinY;
  const z1 = z * cosY + x * sinY;

  const cosX = Math.cos(ax);
  const sinX = Math.sin(ax);
  const y2 = y * cosX - z1 * sinX;
  const z2 = z1 * cosX + y * sinX;

  const fov = 3.2 / (3.8 - z2);
  return [W / 2 + x1 * scale * fov, H / 2 + y2 * scale * fov];
}

/**
 * Animated rotating 3D tesseract (nested cube) on a 200x150 pixelated canvas.
 */
const DitherCanvas = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = W;
    canvas.height = H;

    let t = 0;
    let rafId = 0;

    const draw = () => {
      ctx.fillStyle = '#080a0c';
      ctx.fillRect(0, 0, W, H);

      // Subtle background dot grid
      ctx.fillStyle = '#1e252c';
      for (let y = 4; y < H; y += 6) {
        for (let x = 4; x < W; x += 6) {
          ctx.fillRect(x, y, 1, 1);
        }
      }

      const outerPts = VERTS.map((v) => project(v, t * 0.6, t, 34));
      const innerPts = VERTS.map((v) => project(v, -t * 0.8, t * 1.2, 16));

      // Diagonal struts connecting inner & outer cubes
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 1;
      for (let i = 0; i < 8; i++) {
        ctx.beginPath();
        ctx.moveTo(outerPts[i][0], outerPts[i][1]);
        ctx.lineTo(innerPts[i][0], innerPts[i][1]);
        ctx.stroke();
      }

      // Outer cube (ice white)
      ctx.strokeStyle = '#eef2f6';
      ctx.lineWidth = 1.5;
      for (const [a, b] of EDGES) {
        ctx.beginPath();
        ctx.moveTo(outerPts[a][0], outerPts[a][1]);
        ctx.lineTo(outerPts[b][0], outerPts[b][1]);
        ctx.stroke();
      }

      // Inner core cube (cyber-mint)
      ctx.strokeStyle = '#00f5a0';
      ctx.lineWidth = 1.5;
      for (const [a, b] of EDGES) {
        ctx.beginPath();
        ctx.moveTo(innerPts[a][0], innerPts[a][1]);
        ctx.lineTo(innerPts[b][0], innerPts[b][1]);
        ctx.stroke();
      }

      // Crisp corner node squares
      ctx.fillStyle = '#eef2f6';
      for (const [px, py] of outerPts) {
        ctx.fillRect(px - 1.5, py - 1.5, 3, 3);
      }

      t += 0.015;
      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  return (
    <div className="dither-viewport">
      <canvas
        ref={canvasRef}
        className="dither-canvas"
        aria-label="Animated 3D rotating tesseract wireframe"
      />
      <div className="reticle-overlay" aria-hidden="true">
        <div className="reticle-h" />
        <div className="reticle-box" />
        <div className="reticle-tag">SYS.01 // FULL STACK &amp; WEB3</div>
      </div>
    </div>
  );
};

export default DitherCanvas;
