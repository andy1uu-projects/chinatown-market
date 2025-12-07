"use client";

import { MdOutlineLightMode, MdOutlineDarkMode } from "react-icons/md";
import React, { useState, useEffect } from "react";
import { useTheme } from "next-themes";

const ThemeSwitcher = () => {
  const [mounted, setMounted] = useState(false);
  const { setTheme, resolvedTheme } = useTheme();

  useEffect(() => setMounted(true), []);

  if (!mounted)
    return (
      <button
        aria-label="Loading"
        color="default"
        className={`flex justify-start rounded-lg p-3`}
      />
    );

  if (resolvedTheme === "dark") {
    return (
      <button
        onClick={() => setTheme("light")}
        aria-label="Light"
        className={`group bg-primary relative flex w-fit justify-start gap-2 rounded-full p-2 transition-all hover:rounded-md`}>
        <MdOutlineLightMode size={28} className="text-light my-auto" />
      </button>
    );
  }

  if (resolvedTheme === "light") {
    return (
      <button
        onClick={() => setTheme("dark")}
        aria-label="Dark"
        className={`group bg-primary relative flex w-fit justify-start gap-2 rounded-full p-2 hover:rounded-md`}>
        <MdOutlineDarkMode size={28} className="text-dark my-auto" />
      </button>
    );
  }
};

export default ThemeSwitcher;
