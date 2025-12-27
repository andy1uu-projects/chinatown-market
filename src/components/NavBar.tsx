"use client";

import React, { useEffect, useState } from "react";

import { motion, useAnimation } from "framer-motion";

import NavBarLink from "./NavBarLink";
import ThemeSwitcher from "./ThemeSwitcher";
const NavBar = () => {
  const [open, setOpen] = useState(false);
  const controls = useAnimation();

  useEffect(() => {
    if (typeof window !== "undefined") {
      if (open) {
        controls.start({
          width: window.innerWidth - 48,
          height: window.innerHeight - 32,
          opacity: 1,
          transition: { duration: 0.7, ease: "easeIn" },
        });
      } else {
        controls.start({
          width: 80,
          height: 80,
          transition: { duration: 0.7, ease: "easeOut", delay: 0.3 },
        });
      }
    }
  }, [open, controls]);

  useEffect(() => {
    const handleResize = () => {
      setOpen(false);
    };

    handleResize();

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const navBarLinks = [
    {
      keyProp: "home",
      label: "Home",
      link: "/",
      open: open,
    },
    {
      keyProp: "products",
      label: "Our Products",
      link: "/products",
      open: open,
    },
  ];

  return (
    <>
      <div
        className="NavBar-mobileButton bg-primary hover:bg-secondary fixed top-4 right-4 z-20 flex h-20 w-20 flex-col justify-between rounded-xl px-4 py-6 transition-colors lg:hidden"
        onClick={() => setOpen(!open)}>
        <motion.span
          className="h-1 w-12 rounded-full bg-white"
          animate={open ? { rotate: -45, y: 14 } : { rotate: 0, y: 0 }}
          transition={{ duration: 0.3 }}
        />
        <motion.span
          className="h-1 w-12 rounded-full bg-white"
          animate={{ opacity: open ? 0 : 1 }}
          transition={{ duration: 0.3 }}
        />
        <motion.span
          className="h-1 w-12 rounded-full bg-white"
          animate={open ? { rotate: 45, y: -14 } : { rotate: 0, y: 0 }}
          transition={{ duration: 0.3 }}
        />
      </div>
      <motion.div
        className="NavBar-mobileMenu bg-primary fixed top-0 right-0 z-10 m-4 rounded-xl opacity-0 lg:hidden"
        animate={controls}>
        <motion.div
          className="my-auto hidden flex-col"
          animate={open ? "open" : "closed"}
          variants={{
            open: {
              display: "flex",
              opacity: 1,
              transition: { duration: 0.3, ease: "easeIn", delay: 0.7 },
            },
            closed: {
              display: "none",
              opacity: 0,
              transition: { duration: 0.3, ease: "easeOut" },
            },
          }}>
          <div className="h-30">
            <ThemeSwitcher className="hover:bg-secondary text-light rounded-xl p-5 text-5xl" />
          </div>
          <div className="flex flex-col gap-8 px-4">
            {navBarLinks.map((navBarLink) => (
              <NavBarLink
                key={navBarLink.keyProp}
                label={navBarLink.label}
                link={navBarLink.link}
              />
            ))}
          </div>
        </motion.div>
      </motion.div>
      <motion.div className="NavBar-desktopMenu hidden gap-8 lg:flex">
        {navBarLinks.map((navBarLink) => (
          <NavBarLink
            key={navBarLink.keyProp}
            label={navBarLink.label}
            link={navBarLink.link}
          />
        ))}
        <ThemeSwitcher className="hover:bg-secondary dark:text-light bg-primary rounded-full p-2 text-4xl" />
      </motion.div>
    </>
  );
};

export default NavBar;
