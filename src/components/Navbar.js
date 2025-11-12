import React from "react";

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg bg-light fixed-top shadow-sm">
      <div className="container">
        <a className="navbar-brand fw-bold text-danger" href="#home">
          <i className="bi bi-mortarboard-fill me-2"></i> BrightFuture School
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item"><a className="nav-link" href="#students">Students</a></li>
            <li className="nav-item"><a className="nav-link" href="#faculty">Faculty</a></li>
            <li className="nav-item"><a className="nav-link" href="#vision">Vision</a></li>
            <li className="nav-item"><a className="nav-link" href="#contact">Contact</a></li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
