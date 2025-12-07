import React from "react";
import NavBar from "./NavBar";

const Header = () => (
  <header className="Header flex h-28 w-full items-center justify-between p-4 lg:px-8 xl:px-32">
    <a href="/">
      <h1 className="Header-title text-primary mr-20 w-full text-4xl font-bold lg:w-fit lg:text-4xl">
        Chinatown Market
      </h1>
    </a>
    <NavBar />
  </header>
);

export default Header;
