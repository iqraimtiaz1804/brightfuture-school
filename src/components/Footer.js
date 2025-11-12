import React from "react";

const Footer = () => {
  return (
    <footer className="py-3 bg-dark text-white mt-5">
      <div className="container text-center small">
        &copy; {new Date().getFullYear()} BrightFuture School · All Rights Reserved
      </div>
    </footer>
  );
};

export default Footer;
