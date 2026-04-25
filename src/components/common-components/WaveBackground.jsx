/**
 * WaveBackground
 * --------------
 * Layered flowing sine-wave lines with colour cycling.
 * Colour palette: #007682 · #604185 · #59B4C7 · #CEDD88
 *
 * Usage:
 *   <WaveBackground>
 *     <YourContent />
 *   </WaveBackground>
 *
 * Props:
 *   children   – content rendered above the background
 *   style      – extra inline styles on the wrapper
 *   className  – additional class names
 *   dark       – boolean, dark base (default true)
 *   waveCount  – number of wave lines per layer (default 7)
 *   speed      – animation speed multiplier (default 1)
 */

import { useEffect, useRef } from "react";

const WAVES = [
  { color:"#007682", alpha:0.45, amp:0.06, freq:1.8, phaseSpeed:0.35, yBase:0.35 },
  { color:"#604185", alpha:0.35, amp:0.08, freq:1.4, phaseSpeed:0.28, yBase:0.48 },
  { color:"#59B4C7", alpha:0.40, amp:0.05, freq:2.2, phaseSpeed:0.42, yBase:0.55 },
  { color:"#CEDD88", alpha:0.25, amp:0.07, freq:1.1, phaseSpeed:0.22, yBase:0.68 },
  { color:"#007682", alpha:0.20, amp:0.04, freq:2.6, phaseSpeed:0.50, yBase:0.75 },
  { color:"#604185", alpha:0.18, amp:0.09, freq:0.9, phaseSpeed:0.18, yBase:0.25 },
  { color:"#59B4C7", alpha:0.22, amp:0.06, freq:1.6, phaseSpeed:0.33, yBase:0.62 },
];

function hexRgb(h) {
  return [parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
}

export default function WaveBackground({ children, style={}, className="", dark=true, speed=1 }) {
  const ref = useRef(null);
  const raf = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let W, H, dpr;

    function resize() {
      dpr = window.devicePixelRatio || 1;
      W = canvas.offsetWidth; H = canvas.offsetHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas.parentElement);

    function drawWave(wave, t, linesOffset) {
      const yCenter = wave.yBase * H;
      const amplitude = wave.amp * H;
      const [r, g, b] = hexRgb(wave.color);

      // Draw multiple lines for a ribbon effect
      const ribbonCount = 4;
      for (let n = 0; n < ribbonCount; n++) {
        const layerAmp = amplitude * (1 - n * 0.18);
        const layerAlpha = wave.alpha * (1 - n * 0.22) * (dark ? 1 : 0.7);
        const phaseShift = n * 0.15;

        ctx.beginPath();
        ctx.moveTo(0, yCenter);
        for (let x = 0; x <= W; x += 2) {
          const nx = x / W;
          const y = yCenter
            + Math.sin(nx * wave.freq * Math.PI * 2 + t * wave.phaseSpeed * speed + phaseShift) * layerAmp
            + Math.sin(nx * wave.freq * 0.5 * Math.PI * 2 + t * wave.phaseSpeed * 0.7 * speed) * layerAmp * 0.4;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(W, H);
        ctx.lineTo(0, H);
        ctx.closePath();

        const grad = ctx.createLinearGradient(0, yCenter - amplitude, 0, yCenter + amplitude);
        grad.addColorStop(0, `rgba(${r},${g},${b},0)`);
        grad.addColorStop(0.5, `rgba(${r},${g},${b},${layerAlpha})`);
        grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
        ctx.fillStyle = grad;
        ctx.fill();
      }

      // Top edge line
      ctx.beginPath();
      ctx.moveTo(0, yCenter);
      for (let x = 0; x <= W; x += 2) {
        const nx = x / W;
        const y = yCenter
          + Math.sin(nx * wave.freq * Math.PI * 2 + t * wave.phaseSpeed * speed) * amplitude
          + Math.sin(nx * wave.freq * 0.5 * Math.PI * 2 + t * wave.phaseSpeed * 0.7 * speed) * amplitude * 0.4;
        ctx.lineTo(x, y);
      }
      ctx.strokeStyle = `rgba(${r},${g},${b},${wave.alpha * 0.9})`;
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    function draw(ts) {
      ctx.clearRect(0, 0, W, H);
      const t = ts * 0.001;
      WAVES.forEach((w, i) => drawWave(w, t, i));
      raf.current = requestAnimationFrame(draw);
    }

    raf.current = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf.current); ro.disconnect(); };
  }, [dark, speed]);

  const base = dark
  ? "linear-gradient(180deg,#080f11 0%,#0f0a18 50%,#080f0c 100%)"
  : "#ffffff";

  return (
    <div className={className} style={{ position:"relative", overflow:"hidden", background:base, ...style }}>
      <canvas ref={ref} aria-hidden="true"
        style={{ position:"absolute", inset:0, width:"100%", height:"100%", display:"block" }} />
      <div style={{ position:"relative", zIndex:1 }}>{children}</div>
    </div>
  );
}
