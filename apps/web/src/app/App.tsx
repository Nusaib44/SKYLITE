import { useEffect, useState, useMemo } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { LenisProvider } from "../effects/LenisProvider";
import { Cursor } from "../effects/Cursor";
import { ScrollProgress } from "../effects/ScrollProgress";
import { RouteTransition } from "../effects/RouteTransition";
import { Home } from "../pages/Home";
import { NotFound } from "../pages/NotFound";
import { Loader } from "../effects/Loader";
import { ThemeContext } from "../effects/ThemeContext";
import { usePrefersReducedMotion } from "../lib/usePrefersReducedMotion";

export default function App() {
  const location = useLocation();
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const prefersReduced = usePrefersReducedMotion();
  const [motionReduced, setMotionReduced] = useState(prefersReduced);
  const value = useMemo(
    () => ({ theme, setTheme, motionReduced, setMotionReduced }),
    [theme, motionReduced]
  );

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [location.pathname]);

  useEffect(() => {
    setMotionReduced(prefersReduced);
  }, [prefersReduced]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    root.classList.toggle("light", theme === "light");
  }, [theme]);

  return (
    <ThemeContext.Provider value={value}>
      <LenisProvider disabled={motionReduced}>
        <Loader />
        <Cursor />
        <ScrollProgress />
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<RouteTransition><Home /></RouteTransition>} />
            <Route path="*" element={<RouteTransition><NotFound /></RouteTransition>} />
          </Routes>
        </AnimatePresence>
      </LenisProvider>
    </ThemeContext.Provider>
  );
}
