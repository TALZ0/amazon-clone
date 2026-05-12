// 🤖 Cursor Feature #1 — Dark Mode
// 🌙 Toggle between light and dark theme; preference remembered in localStorage
import { useEffect, useState } from "react";

const DARK_KEY = "amazon-clone-dark";

const useDarkMode = () => {
  const [dark, setDark] = useState(() => {
    try {
      const stored = localStorage.getItem(DARK_KEY);
      if (stored !== null) return stored === "true";
    } catch {}
    return window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
    try {
      localStorage.setItem(DARK_KEY, String(dark));
    } catch {}
  }, [dark]);

  const toggle = () => setDark((d) => !d);

  return { dark, toggle };
};

export default useDarkMode;
