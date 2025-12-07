"use client";

import React from "react";

import { usePathname } from "next/navigation";

const NavBarLink = ({ label, link }: { label: string; link: string }) => {
  const pathname = usePathname();

  return (
    <a
      href={link}
      aria-label={label}
      className={`NavBarLink lg:hover:border-b-primary lg:hover:text-primary flex items-center gap-2 text-center text-4xl font-semibold lg:justify-center lg:border-b-2 lg:border-b-transparent lg:text-3xl lg:transition-all lg:duration-300 lg:ease-in-out ${pathname === link ? "text-light dark:text-dark lg:text-primary lg:dark:text-primary" : ""}`}>
      {label}
    </a>
  );
};

export default NavBarLink;
