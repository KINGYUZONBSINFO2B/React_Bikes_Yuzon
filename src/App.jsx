import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Bikes from "./components/Bikes";
import Contact from "./components/Contact";


const App = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Bikes />
      <Contact />
    </>
  );
};

export default App;
