import { type ReactNode, useEffect } from "react";
import Lenis from "lenis";

export function LenisProvider({ children, disabled = false }: { children: ReactNode; disabled?: boolean }) {
  useEffect(() => {
    if (disabled) return;
    const lenis = new Lenis({
      smoothWheel: true,
      lerp: 0.08
    });

    let raf = 0;
    const loop = (t: number) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, [disabled]);

  return <>{children}</>;
}
