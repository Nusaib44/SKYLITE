import { useEffect, useRef } from "react";

export function Cursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const stateRef = useRef<"default" | "link" | "drag">("default");

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let rx = x;
    let ry = y;

    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      dot.style.transform = `translate(${x}px, ${y}px)`;
    };

    let raf = 0;
    const loop = () => {
      rx += (x - rx) * 0.14;
      ry += (y - ry) * 0.14;
      ring.style.transform = `translate(${rx}px, ${ry}px) scale(${stateRef.current === "drag" ? 1.5 : 1})`;
      ring.style.borderColor = stateRef.current === "link" ? "rgba(200,164,93,0.9)" : "var(--ring)";
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onEnter = (e: Event) => {
      const target = e.target as HTMLElement;
      if (target?.closest("a, button")) stateRef.current = "link";
      if (target?.dataset?.cursor === "drag") stateRef.current = "drag";
    };
    const onLeave = () => (stateRef.current = "default");

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onEnter);
    document.addEventListener("pointerout", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onEnter);
      document.removeEventListener("pointerout", onLeave);
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="skylite-cursor-ring hidden md:block" />
      <div ref={dotRef} className="skylite-cursor hidden md:block" />
    </>
  );
}
