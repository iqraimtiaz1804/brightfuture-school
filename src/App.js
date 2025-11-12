import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Students from "./components/Students";
import Faculty from "./components/Faculty";
import Vision from "./components/Vision";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import "./App.css";

const App = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <div className="container my-5">
        <Students />
        <Faculty />
        <Vision />
        <Contact />
      </div>
      <Footer />
    </>
  );
};

export default App;
