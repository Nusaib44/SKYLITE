import { Link, NavLink } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "../effects/ThemeContext";

export function Navbar() {
  const { theme, setTheme, motionReduced, setMotionReduced } = useContext(ThemeContext);
  const navClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm transition-colors ${isActive ? "text-white" : "text-white/70 hover:text-white"}`;

  return (
    <header className="sticky top-0 z-40 glass-nav">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Link to="/" className="group flex items-center gap-2">
          <span className="text-lg font-[800] tracking-tighter text-white">SKYLITE GROUP</span>
        </Link>
        <nav className="flex items-center gap-8">
          <NavLink to="/" className={navClass}>
            Home
          </NavLink>
          <div className="flex items-center gap-4 pl-4 border-l border-white/10">
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/50 hover:text-white transition-colors"
            >
              {theme === "dark" ? "Light" : "Dark"}
            </button>
            <button
              onClick={() => setMotionReduced(!motionReduced)}
              className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/50 hover:text-white transition-colors"
              title="Toggle reduced motion"
            >
               {motionReduced ? "Static" : "Motion"}
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
