import { useState } from "react";

function NavBar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="logo">MyPortfolio</div>

      <nav className={open ? "nav-links open" : "nav-links"}>
        <a href="#home">Home</a>
        <a href="#about">About Me</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
        <a href="#resume">Resume</a>
      </nav>

      <div className="hamburger" onClick={() => setOpen(!open)}>
        ☰
      </div>
    </header>
  );
}

export default NavBar;
