import React, { useEffect, useRef } from "react";
import { cursorOffset, makeWaveField } from "./wave-field.js";

export function SoundWaves() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    if (!context) return;
    const page = canvas.parentElement;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let points = [];
    let cursor = null;
    let frame = 0;

    function resize() {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      const density = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * density);
      canvas.height = Math.round(height * density);
      context.setTransform(density, 0, 0, density, 0, 0);
      points = makeWaveField(width, height).map(point => ({ ...point, offsetX: 0, offsetY: 0 }));
      cursor = null;
      queuePaint();
    }

    function paint() {
      frame = 0;
      context.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
      let moving = false;

      for (const point of points) {
        const { radius, length, slope, color, opacity, sparkle } = point;
        const [targetX, targetY] = cursorOffset(point, cursor);
        const dx = targetX - point.offsetX;
        const dy = targetY - point.offsetY;
        if (Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1) {
          point.offsetX += dx * 0.2;
          point.offsetY += dy * 0.2;
          moving = true;
        } else {
          point.offsetX = targetX;
          point.offsetY = targetY;
        }
        const x = point.x + point.offsetX;
        const y = point.y + point.offsetY;
        const offset = point.offsetX || point.offsetY ? Math.hypot(point.offsetX, point.offsetY) : 0;
        const trail = Math.min(18, offset * .21);
        const isLightTheme = document.documentElement.dataset.theme === "light";
        const themeAlphaScale = isLightTheme ? 0.55 : 1;
        const starColor = isLightTheme ? "#3a2858" : color;
        context.globalAlpha = Math.min(1, (opacity + offset * .006) * themeAlphaScale);
        context.beginPath();
        if (trail > .9 || sparkle || length) {
          context.strokeStyle = starColor;
          context.lineWidth = radius * 1.2;
          context.lineCap = "round";
          if (trail > .9) {
            context.moveTo(x, y);
            context.lineTo(x - point.offsetX * trail / offset, y - point.offsetY * trail / offset);
            context.stroke();
          } else if (sparkle) {
            const arm = radius * 1.85;
            context.moveTo(x - arm, y);
            context.lineTo(x + arm, y);
            context.moveTo(x, y - arm);
            context.lineTo(x, y + arm);
            context.stroke();
            context.beginPath();
            context.fillStyle = starColor;
            context.arc(x, y, radius * 0.65, 0, Math.PI * 2);
            context.fill();
          } else {
            context.moveTo(x, y);
            context.lineTo(x + length, y + length * slope);
            context.stroke();
          }
        } else {
          context.fillStyle = starColor;
          context.arc(x, y, radius, 0, Math.PI * 2);
          context.fill();
        }
      }
      if (moving) queuePaint();
    }

    function queuePaint() {
      if (!frame) frame = window.requestAnimationFrame(paint);
    }

    function move(event) {
      if (reducedMotion.matches || event.pointerType === "touch") return;
      const bounds = canvas.getBoundingClientRect();
      cursor = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
      queuePaint();
    }

    function reset() {
      cursor = null;
      if (reducedMotion.matches) {
        for (const point of points) point.offsetX = point.offsetY = 0;
      }
      queuePaint();
    }

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();
    page.addEventListener("pointermove", move);
    page.addEventListener("pointerleave", reset);
    reducedMotion.addEventListener("change", reset);

    return () => {
      observer.disconnect();
      page.removeEventListener("pointermove", move);
      page.removeEventListener("pointerleave", reset);
      reducedMotion.removeEventListener("change", reset);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return <canvas ref={canvasRef} className="page-waves" aria-hidden="true" />;
}
