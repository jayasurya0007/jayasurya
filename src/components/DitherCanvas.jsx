import { useEffect, useRef } from 'react';

const W = 256;
const H = 192;
const HEX_CHARS = '0123456789ABCDEF#@$*';
const COLS = 32;
const COL_WIDTH = W / COLS;

/**
 * Hacker hex & RGB-glitch signal stream canvas.
 * Clicking the viewport or invoking `onTriggerGlitch` injects a horizontal slice tear.
 */
const DitherCanvas = ({ glitchPulse, onTriggerGlitch }) => {
  const canvasRef = useRef(null);
  const glitchIntensityRef = useRef(0);

  useEffect(() => {
    if (glitchPulse > 0) {
      glitchIntensityRef.current = 1;
    }
  }, [glitchPulse]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    canvas.width = W;
    canvas.height = H;

    const drops = Array.from({ length: COLS }, () => Math.random() * 24);
    let rafId = 0;

    const drawHackStream = () => {
      ctx.fillStyle = 'rgba(5, 6, 8, 0.24)';
      ctx.fillRect(0, 0, W, H);

      ctx.font = '8px "JetBrains Mono", monospace';

      for (let i = 0; i < COLS; i++) {
        const ch = HEX_CHARS[Math.floor(Math.random() * HEX_CHARS.length)];
        const x = i * COL_WIDTH + 2;
        const y = drops[i] * 8;

        const roll = Math.random();
        if (roll > 0.96) {
          ctx.fillStyle = '#ff2a55';
        } else if (roll > 0.91) {
          ctx.fillStyle = '#00e5ff';
        } else {
          ctx.fillStyle = '#00ff66';
        }

        ctx.fillText(ch, x, y);

        if (y > H && Math.random() > 0.965) {
          drops[i] = 0;
        }
        drops[i] += 0.45 + (i % 3) * 0.15;
      }

      if (glitchIntensityRef.current > 0.05 || Math.random() > 0.975) {
        const sliceY = Math.floor(Math.random() * (H - 14));
        const sliceH = Math.floor(4 + Math.random() * 10);
        const shiftX = Math.floor((Math.random() - 0.5) * 26);
        const sliceData = ctx.getImageData(0, sliceY, W, sliceH);
        ctx.clearRect(0, sliceY, W, sliceH);
        ctx.putImageData(sliceData, shiftX, sliceY);
        glitchIntensityRef.current *= 0.85;
      }

      rafId = window.requestAnimationFrame(drawHackStream);
    };

    rafId = window.requestAnimationFrame(drawHackStream);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  return (
    <div className="term-monitor">
      <div className="term-bar">
        <span>PTY // /dev/pts/0 — HEX_STREAM</span>
        <span className="rec">● LIVE SIGNAL</span>
      </div>
      <div
        className="term-canvas-wrap"
        role="button"
        tabIndex={0}
        onClick={onTriggerGlitch}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onTriggerGlitch();
          }
        }}
        title="Click to inject signal glitch"
        aria-label="Live hex signal terminal canvas. Click to trigger signal glitch."
      >
        <canvas ref={canvasRef} className="hack-canvas" />
      </div>
      <div className="term-footer">
        <span>STATUS: INTRUSION_TESTED // OK</span>
        <span>CLICK FRAME TO GLITCH</span>
      </div>
    </div>
  );
};

export default DitherCanvas;
