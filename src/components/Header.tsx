import React from "react";

import NavBar from "./NavBar";

const Header = () => (
  <header className="Header flex h-28 w-full items-center justify-between p-4 text-center lg:px-8 xl:px-32">
    <a
      className="text-primary mr-20 w-full text-4xl font-bold lg:mr-0 lg:w-fit lg:text-4xl"
      href="/">
      <h1 className="Header-title">Chinatown Market</h1>
    </a>
    <NavBar />
  </header>
);

export default Header;
