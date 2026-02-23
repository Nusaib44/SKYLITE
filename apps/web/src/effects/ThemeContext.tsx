import { createContext } from "react";

export const ThemeContext = createContext<{
  theme: "dark" | "light";
  setTheme: (t: "dark" | "light") => void;
  motionReduced: boolean;
  setMotionReduced: (v: boolean) => void;
}>({
  theme: "dark",
  setTheme: () => {},
  motionReduced: false,
  setMotionReduced: () => {}
});

