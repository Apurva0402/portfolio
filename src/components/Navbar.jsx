import React from "react";

const Navbar = ({ darkMode, toggleDarkMode }) => {
  return (
    <div className="navbar">
      <h1>My Portfolio</h1>
      <ul>
        <li><a href="#about">About</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#contact">Contact</a></li>
        {/* Dark Mode Toggle Switch */}
        <li>
          <div className="toggle-switch" onClick={toggleDarkMode}>
            <div className={`switch ${darkMode ? "active" : ""}`}></div>
          </div>
        </li>
      </ul>
    </div>
  );
};

export default Navbar;
