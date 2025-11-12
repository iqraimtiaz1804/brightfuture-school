import React, { useState, useEffect } from "react";

const Faculty = () => {
  const [teachers, setTeachers] = useState([]);
  const [formData, setFormData] = useState({
    fullname: "",
    subject: "",
    bio: "",
    image: "",
  });
  const [editIndex, setEditIndex] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem("teachers");
    if (saved) setTeachers(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("teachers", JSON.stringify(teachers));
  }, [teachers]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullname || !formData.subject || !formData.bio) {
      alert("Please fill all fields!");
      return;
    }

    if (editIndex !== null) {
      const updated = [...teachers];
      updated[editIndex] = formData;
      setTeachers(updated);
      setEditIndex(null);
    } else {
      setTeachers([...teachers, formData]);
    }

    setFormData({ fullname: "", subject: "", bio: "", image: "" });
  };

  const handleEdit = (index) => {
    setFormData(teachers[index]);
    setEditIndex(index);
  };

  const handleDelete = (index) => {
    if (window.confirm("Delete this teacher?")) {
      const updated = teachers.filter((_, i) => i !== index);
      setTeachers(updated);
    }
  };

  return (
    <section id="faculty" className="my-5">
      <div className="container">
        <h2 className="text-danger mb-4 text-center">👩‍🏫 Our Faculty</h2>

        {/* Form */}
        <div className="card shadow-sm mb-4">
          <div className="card-body">
            <h5 className="card-title">{editIndex !== null ? "Edit Teacher" : "Add Teacher"}</h5>
            <form className="row g-3" onSubmit={handleSubmit}>
              <div className="col-md-6">
                <label className="form-label">Full Name</label>
                <input
                  name="fullname"
                  className="form-control"
                  value={formData.fullname}
                  onChange={handleChange}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label">Subject</label>
                <input
                  name="subject"
                  className="form-control"
                  value={formData.subject}
                  onChange={handleChange}
                />
              </div>
              <div className="col-md-12">
                <label className="form-label">Bio / Philosophy</label>
                <textarea
                  name="bio"
                  rows="2"
                  className="form-control"
                  value={formData.bio}
                  onChange={handleChange}
                ></textarea>
              </div>
              <div className="col-md-12">
                <label className="form-label">Image URL (optional)</label>
                <input
                  name="image"
                  className="form-control"
                  value={formData.image}
                  onChange={handleChange}
                />
              </div>
              <div className="col-12 text-end">
                <button className="btn btn-danger" type="submit">
                  {editIndex !== null ? "Update" : "Add Teacher"}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Display Teachers */}
        <div className="row g-3">
          {teachers.length === 0 ? (
            <p className="text-center text-muted">No teachers added yet.</p>
          ) : (
            teachers.map((t, i) => (
              <div className="col-md-4" key={i}>
                <div className="card h-100 shadow-sm">
                  {t.image && (
                    <img
                      src={t.image}
                      alt={t.fullname}
                      className="card-img-top"
                      style={{ height: "220px", objectFit: "cover" }}
                    />
                  )}
                  <div className="card-body text-center">
                    <h5 className="card-title mb-1">{t.fullname}</h5>
                    <p className="text-muted small">{t.subject}</p>
                    <p className="small">{t.bio}</p>
                    <div className="d-flex justify-content-center gap-2">
                      <button
                        className="btn btn-sm btn-outline-primary"
                        onClick={() => handleEdit(i)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => handleDelete(i)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
};

export default Faculty;
