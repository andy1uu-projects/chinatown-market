"use client";

import { FaSun, FaMoon } from "react-icons/fa6";
import React, { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import ProgressIndicator from "./ProgressIndicator";

const ThemeSwitcher = ({ className }: { className: string }) => {
  const [mounted, setMounted] = useState(false);
  const { setTheme, resolvedTheme } = useTheme();

  useEffect(() => setMounted(true), []);

  if (!mounted)
    return (
      <button aria-label="Loading" disabled className={className}>
        <ProgressIndicator />
      </button>
    );

  if (resolvedTheme === "dark") {
    return (
      <button
        onClick={() => setTheme("light")}
        aria-label="Light"
        className={className}>
        <FaSun />
      </button>
    );
  }

  if (resolvedTheme === "light") {
    return (
      <button
        onClick={() => setTheme("dark")}
        aria-label="Dark"
        className={className}>
        <FaMoon />
      </button>
    );
  }
};

export default ThemeSwitcher;
