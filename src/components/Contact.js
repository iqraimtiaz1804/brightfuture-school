import React, { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Your message has been received.");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="my-5">
      <div className="container">
        <h2 className="text-danger text-center mb-4">📬 Contact Us</h2>
        <div className="row align-items-center">
          <div className="col-md-6">
            <h5>BrightFuture School</h5>
            <p className="text-muted">
              Admissions: admissions@brightfuture.edu.pk <br />
              Phone: +92 300 0000000
            </p>
          </div>
          <div className="col-md-6">
            <form onSubmit={handleSubmit} className="row g-3">
              <div className="col-12">
                <input
                  name="name"
                  placeholder="Name"
                  className="form-control"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-12">
                <input
                  name="email"
                  type="email"
                  placeholder="Email"
                  className="form-control"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-12">
                <textarea
                  name="message"
                  rows="3"
                  placeholder="Message"
                  className="form-control"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>
              <div className="col-12 text-end">
                <button className="btn btn-danger" type="submit">
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
