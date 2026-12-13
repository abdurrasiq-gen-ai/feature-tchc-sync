"use client";

import { useEffect, useRef, useState } from "react";

const INTERACTIVE =
  'a, button, input, textarea, select, label, summary, [role="button"], [data-cursor]';

/**
 * Green medical cross cursor. Replaces the native cursor on desktop
 * (fine pointers only). A soft ring with a medical plus follows with
 * a gentle lag, a precise dot tracks instantly, and the ring fills
 * green over anything clickable. Touch and reduced-motion visitors
 * keep their normal cursor.
 */
export default function Cursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [hover, setHover] = useState(false);
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setEnabled(true);
    document.body.classList.add("cursor-on");

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let rx = x;
    let ry = y;
    let raf = 0;
    let visible = false;

    const setVisible = (v: boolean) => {
      visible = v;
      const opacity = v ? "1" : "0";
      if (ringRef.current) ringRef.current.style.opacity = opacity;
      if (dotRef.current) dotRef.current.style.opacity = opacity;
    };

    const loop = () => {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      }
      raf = window.requestAnimationFrame(loop);
    };
    raf = window.requestAnimationFrame(loop);

    const onMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!visible) setVisible(true);
      const t = e.target as HTMLElement | null;
      setHover(!!t?.closest?.(INTERACTIVE));
    };
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.documentElement.addEventListener("mouseenter", onEnter);

    return () => {
      document.body.classList.remove("cursor-on");
      window.cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.removeEventListener("mouseenter", onEnter);
    };
  }, []);

  if (!enabled) return null;

  const plusBar = hover ? "bg-white" : "bg-healing";

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[999]">
      {/* lagging medical ring */}
      <div
        ref={ringRef}
        className="absolute left-0 top-0 opacity-0 transition-opacity duration-200"
      >
        <div
          className={`relative flex h-[38px] w-[38px] items-center justify-center rounded-full border-2 transition-all duration-200 ${
            hover
              ? "border-healing bg-healing shadow-[0_4px_16px_rgba(46,125,91,0.45)]"
              : "border-healing bg-white/25 backdrop-blur-[1px]"
          } ${pressed ? "scale-90" : hover ? "scale-[1.3]" : "scale-100"}`}
        >
          {/* medical plus */}
          <span className={`absolute h-[3px] w-[15px] rounded-full transition-colors ${plusBar}`} />
          <span className={`absolute h-[15px] w-[3px] rounded-full transition-colors ${plusBar}`} />
        </div>
      </div>
      {/* precise centre dot */}
      <div
        ref={dotRef}
        className="absolute left-0 top-0 opacity-0 transition-opacity duration-200"
      >
        <span
          className={`block h-[5px] w-[5px] rounded-full transition-colors ${
            hover ? "bg-white" : "bg-healing"
          }`}
        />
      </div>
    </div>
  );
}
