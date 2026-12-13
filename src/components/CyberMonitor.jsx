import { useEffect, useRef, useState } from 'react';

const MODES = [
  { id: 'net', label: '01: NET_TOPOLOGY' },
  { id: 'wave', label: '02: SIGNAL_SCOPE' },
  { id: 'hex', label: '03: HEX_MATRIX' },
];

const TECH_NODES = [
  { label: 'KERNEL', x: 0, y: 0, z: 0, core: true },
  { label: 'REACT', x: -0.68, y: -0.44, z: 0.28 },
  { label: 'NODE.JS', x: 0.66, y: -0.38, z: -0.22 },
  { label: 'SOLIDITY', x: 0.58, y: 0.48, z: 0.35 },
  { label: 'MONGODB', x: -0.62, y: 0.44, z: -0.3 },
  { label: 'AWS', x: 0.04, y: -0.74, z: 0.16 },
  { label: 'WEB3', x: -0.14, y: 0.72, z: -0.18 },
  { label: 'AI/ML', x: 0.78, y: 0.04, z: 0.12 },
  { label: 'SOCKET', x: -0.82, y: 0.02, z: -0.12 },
];

const NET_EDGES = [
  [0, 1],
  [0, 2],
  [0, 3],
  [0, 4],
  [0, 5],
  [0, 6],
  [0, 7],
  [0, 8],
  [1, 5],
  [5, 2],
  [2, 7],
  [7, 3],
  [3, 6],
  [6, 4],
  [4, 8],
  [8, 1],
];

const HEX_CHARS = '0123456789ABCDEF';

/**
 * Razor-sharp HiDPI interactive hacker telemetry monitor with 3 switchable
 * visualization modes: 3D Network Topology, Multi-channel Signal Scope, and
 * row-aligned Hex Matrix stream.
 */
const CyberMonitor = ({ glitchPulse = 0, onSignalPing }) => {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const [mode, setMode] = useState('net');
  const [hoverCoords, setHoverCoords] = useState('X:000 Y:000');
  const modeRef = useRef('net');
  const pointerRef = useRef({ x: 0, y: 0, active: false });
  const shockwavesRef = useRef([]);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    if (glitchPulse > 0) {
      shockwavesRef.current.push({ r: 4, alpha: 1, color: '#00ff66' });
    }
  }, [glitchPulse]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 480;
    let height = 360;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      width = Math.max(240, Math.floor(rect.width));
      height = Math.max(180, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    // State for NET_TOPOLOGY packets
    const packets = NET_EDGES.map((edge, idx) => ({
      edge,
      progress: (idx * 0.17) % 1,
      speed: 0.005 + (idx % 4) * 0.0022,
      reverse: idx % 2 === 1,
    }));

    // State for HEX_MATRIX crisp row-snapped streams
    const cellW = 14;
    const cellH = 16;
    let hexCols = [];
    const initHexGrid = () => {
      const count = Math.max(12, Math.floor(width / cellW));
      const rows = Math.max(10, Math.floor(height / cellH));
      hexCols = Array.from({ length: count }, (_, i) => ({
        row: Math.floor(Math.random() * rows),
        tick: 0,
        speed: 4 + (i % 5),
        trail: 6 + (i % 7),
        chars: Array.from(
          { length: rows + 2 },
          () => HEX_CHARS[Math.floor(Math.random() * HEX_CHARS.length)]
        ),
      }));
    };
    initHexGrid();

    let t = 0;
    let smoothTiltX = 0;
    let smoothTiltY = 0;
    let rafId = 0;

    const drawGridBackdrop = () => {
      ctx.fillStyle = '#05070a';
      ctx.fillRect(0, 0, width, height);

      ctx.strokeStyle = 'rgba(30, 42, 54, 0.45)';
      ctx.lineWidth = 1;
      const step = 32;
      ctx.beginPath();
      for (let x = step; x < width; x += step) {
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, height);
      }
      for (let y = step; y < height; y += step) {
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(width, y + 0.5);
      }
      ctx.stroke();
    };

    const drawShockwaves = (cx, cy) => {
      const next = [];
      for (const sw of shockwavesRef.current) {
        sw.r += 5.5;
        sw.alpha *= 0.93;
        if (sw.alpha > 0.04) {
          ctx.strokeStyle =
            sw.color === '#00e5ff'
              ? `rgba(0, 229, 255, ${sw.alpha.toFixed(2)})`
              : `rgba(0, 255, 102, ${sw.alpha.toFixed(2)})`;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(cx, cy, sw.r, 0, Math.PI * 2);
          ctx.stroke();
          next.push(sw);
        }
      }
      shockwavesRef.current = next;
    };

    const renderNet = () => {
      drawGridBackdrop();
      const cx = width * 0.5;
      const cy = height * 0.5;
      const isCompact = width < 380;
      const radius = Math.min(width, height) * (isCompact ? 0.33 : 0.37);

      // Radar rings
      ctx.strokeStyle = 'rgba(0, 255, 102, 0.14)';
      ctx.lineWidth = 1;
      [0.45, 0.78, 1.05].forEach((mult) => {
        ctx.beginPath();
        ctx.arc(cx, cy, radius * mult, 0, Math.PI * 2);
        ctx.stroke();
      });

      // Rotating radar sweep sector
      const sweepAngle = t * 1.1;
      ctx.strokeStyle = 'rgba(0, 229, 255, 0.28)';
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(
        cx + Math.cos(sweepAngle) * radius * 1.05,
        cy + Math.sin(sweepAngle) * radius * 1.05
      );
      ctx.stroke();

      const targetX = pointerRef.current.active ? pointerRef.current.x * 0.55 : 0;
      const targetY = pointerRef.current.active ? pointerRef.current.y * 0.45 : 0;
      smoothTiltX += (targetX - smoothTiltX) * 0.08;
      smoothTiltY += (targetY - smoothTiltY) * 0.08;

      const rotY = t * 0.32 + smoothTiltX;
      const rotX = 0.22 + Math.sin(t * 0.4) * 0.12 + smoothTiltY;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const projected = TECH_NODES.map((node) => {
        const x1 = node.x * cosY - node.z * sinY;
        const z1 = node.z * cosY + node.x * sinY;
        const y2 = node.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + node.y * sinX;
        const persp = 2.4 / (2.7 - z2);
        return {
          ...node,
          sx: cx + x1 * radius * persp,
          sy: cy + y2 * radius * persp,
          depth: (z2 + 1) * 0.5,
        };
      });

      // Edges
      for (const [a, b] of NET_EDGES) {
        const pa = projected[a];
        const pb = projected[b];
        const alpha = 0.16 + ((pa.depth + pb.depth) * 0.5) * 0.34;
        ctx.strokeStyle = `rgba(0, 255, 102, ${alpha.toFixed(2)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(pa.sx, pa.sy);
        ctx.lineTo(pb.sx, pb.sy);
        ctx.stroke();
      }

      // Data packets traveling along edges
      for (const pkt of packets) {
        pkt.progress = (pkt.progress + pkt.speed) % 1;
        const [a, b] = pkt.edge;
        const from = pkt.reverse ? projected[b] : projected[a];
        const to = pkt.reverse ? projected[a] : projected[b];
        const px = from.sx + (to.sx - from.sx) * pkt.progress;
        const py = from.sy + (to.sy - from.sy) * pkt.progress;
        ctx.fillStyle = pkt.reverse ? '#00e5ff' : '#00ff66';
        ctx.fillRect(px - 2, py - 2, 4, 4);
      }

      // Nodes & labels
      ctx.font = isCompact
        ? '600 9px "JetBrains Mono", monospace'
        : '600 10px "JetBrains Mono", monospace';
      for (const pt of projected) {
        const size = pt.core ? 6 : 4;
        if (pt.core) {
          ctx.strokeStyle = 'rgba(0, 255, 102, 0.55)';
          ctx.lineWidth = 1;
          ctx.strokeRect(pt.sx - 9, pt.sy - 9, 18, 18);
        }
        ctx.fillStyle = pt.core ? '#00ff66' : pt.depth > 0.55 ? '#eef2f6' : '#00e5ff';
        ctx.fillRect(pt.sx - size * 0.5, pt.sy - size * 0.5, size, size);

        ctx.fillStyle = pt.core ? '#00ff66' : 'rgba(230, 237, 243, 0.86)';
        ctx.fillText(pt.label, pt.sx + 8, pt.sy + 3);
      }

      drawShockwaves(cx, cy);
    };

    const renderWave = () => {
      drawGridBackdrop();
      const midY = height * 0.5;
      const mouseFreq = pointerRef.current.active ? 1 + pointerRef.current.x * 0.45 : 1;
      const mouseAmp = pointerRef.current.active ? 1 + Math.abs(pointerRef.current.y) * 0.5 : 1;

      // Center baseline
      ctx.strokeStyle = 'rgba(230, 237, 243, 0.16)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, midY + 0.5);
      ctx.lineTo(width, midY + 0.5);
      ctx.stroke();

      // Harmonic cyan wave
      ctx.strokeStyle = 'rgba(0, 229, 255, 0.7)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      for (let x = 0; x <= width; x += 3) {
        const norm = x / width;
        const env = Math.sin(norm * Math.PI);
        const y =
          midY +
          Math.sin(x * 0.045 * mouseFreq - t * 3.4) * 34 * env * mouseAmp +
          Math.cos(x * 0.09 + t * 2.1) * 12 * env;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Primary phosphor green carrier wave
      ctx.strokeStyle = '#00ff66';
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let x = 0; x <= width; x += 2) {
        const norm = x / width;
        const env = Math.sin(norm * Math.PI);
        const y =
          midY +
          Math.sin(x * 0.03 * mouseFreq + t * 2.6) * 44 * env * mouseAmp +
          Math.sin(x * 0.11 - t * 4.5) * 14 * env;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Bottom FFT bar visualizer
      const barCount = 36;
      const barW = Math.max(4, Math.floor((width - 40) / barCount) - 3);
      for (let i = 0; i < barCount; i++) {
        const hVal =
          (0.25 + 0.75 * Math.abs(Math.sin(t * 2.8 + i * 0.42) * Math.cos(t * 1.1 - i * 0.25))) *
          36;
        const bx = 20 + i * ((width - 40) / barCount);
        const by = height - 12 - hVal;
        ctx.fillStyle = hVal > 28 ? '#ff2a55' : i % 3 === 0 ? '#00e5ff' : '#00ff66';
        ctx.fillRect(bx, by, barW, hVal);
      }

      drawShockwaves(width * 0.5, midY);
    };

    const renderHex = () => {
      ctx.fillStyle = '#05070a';
      ctx.fillRect(0, 0, width, height);

      const rows = Math.max(10, Math.floor(height / cellH));
      if (Math.floor(width / cellW) !== hexCols.length) {
        initHexGrid();
      }

      ctx.font = '11px "JetBrains Mono", monospace';

      hexCols.forEach((col, ci) => {
        col.tick += 1;
        if (col.tick >= col.speed) {
          col.tick = 0;
          col.row = (col.row + 1) % (rows + col.trail);
          const mutateRow = Math.floor(Math.random() * col.chars.length);
          col.chars[mutateRow] = HEX_CHARS[Math.floor(Math.random() * HEX_CHARS.length)];
        }

        const x = 6 + ci * cellW;
        for (let step = 0; step < col.trail; step++) {
          const rIdx = col.row - step;
          if (rIdx < 0 || rIdx >= rows) continue;
          const y = 14 + rIdx * cellH;
          const ch = col.chars[rIdx % col.chars.length];

          if (step === 0) {
            ctx.fillStyle = '#eef2f6';
          } else if (step === 1 && ci % 7 === 0) {
            ctx.fillStyle = '#00e5ff';
          } else {
            const alpha = Math.max(0.12, 1 - step / col.trail);
            ctx.fillStyle = `rgba(0, 255, 102, ${alpha.toFixed(2)})`;
          }
          ctx.fillText(ch, x, y);
        }
      });

      drawShockwaves(width * 0.5, height * 0.5);
    };

    const frame = () => {
      if (modeRef.current === 'net') {
        renderNet();
      } else if (modeRef.current === 'wave') {
        renderWave();
      } else {
        renderHex();
      }
      t += 0.02;
      rafId = window.requestAnimationFrame(frame);
    };

    rafId = window.requestAnimationFrame(frame);
    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const rx = e.clientX - rect.left;
    const ry = e.clientY - rect.top;
    pointerRef.current = {
      x: (rx / rect.width) * 2 - 1,
      y: (ry / rect.height) * 2 - 1,
      active: true,
    };
    setHoverCoords(
      `X:${String(Math.round(rx)).padStart(3, '0')} Y:${String(Math.round(ry)).padStart(3, '0')}`
    );
  };

  const handleMouseEnter = () => {
    shockwavesRef.current.push({ r: 4, alpha: 1, color: '#00ff66' });
    if (onSignalPing) {
      onSignalPing();
    }
  };

  const handleClick = () => {
    shockwavesRef.current.push({ r: 6, alpha: 1, color: '#00e5ff' });
    if (onSignalPing) {
      onSignalPing();
    }
  };

  return (
    <div className="term-monitor">
      <div className="term-bar">
        <div className="term-tabs" role="tablist" aria-label="Telemetry visualization mode">
          {MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              role="tab"
              aria-selected={mode === m.id}
              className={`term-tab ${mode === m.id ? 'active' : ''}`}
              onClick={() => setMode(m.id)}
            >
              {m.label}
            </button>
          ))}
        </div>
        <span className="rec">● LIVE</span>
      </div>

      <div
        ref={wrapRef}
        className="term-canvas-wrap"
        role="button"
        tabIndex={0}
        onMouseEnter={handleMouseEnter}
        onMouseMove={handlePointerMove}
        onMouseLeave={() => {
          pointerRef.current.active = false;
        }}
        onClick={handleClick}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleClick();
          }
        }}
        title="Hover or click to emit signal pulse · Move cursor to steer"
        aria-label="Interactive hacker telemetry monitor. Hover or click to emit signal pulse."
      >
        <canvas ref={canvasRef} className="hack-canvas" />
      </div>

      <div className="term-footer">
        <span>{hoverCoords}</span>
        <span>HOVER FRAME TO PING SIGNAL</span>
      </div>
    </div>
  );
};

export default CyberMonitor;
