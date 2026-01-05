import logo from './logo.svg';
import React, { useState, useEffect } from "react";
import './App.css';
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";

function App() {
   const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(!darkMode);


  return (
    <>

    <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode}/>
    
    <Home/>
    <Projects/>
    <Skills/>
    <Contact/>
    </>
  );
}

export default App;
