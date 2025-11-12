import React from "react";

const Hero = () => {
  return (
    <header
      id="home"
      className="d-flex align-items-center text-center text-white"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?auto=format&fit=crop&w=1920&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "60vh",
        position: "relative",
      }}
    >
      <div className="overlay position-absolute w-100 h-100" style={{ background: "rgba(195, 51, 51, 0.4)" }}></div>
      <div className="container position-relative z-1">
        <h1 className="display-5 fw-bold">BrightFuture School</h1>
        <p className="lead mb-4">Where learning meets inspiration ✨</p>
      </div>
    </header>
  );
};

export default Hero;
