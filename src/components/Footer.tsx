import React from "react";

const Footer = () => (
  <footer className="Footer flex h-8 w-full items-center justify-center px-4 text-xs font-medium sm:text-lg">
    <h1>
      {new Date().getFullYear()} &copy; Chinatown Market. All Rights Reserved.
    </h1>
  </footer>
);

export default Footer;
