import React, { useState, useEffect } from "react";

const Students = () => {
  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState({
    fullname: "",
    dob: "",
    email: "",
    contact: "",
    grade: "",
  });
  const [editIndex, setEditIndex] = useState(null);

  // Load data from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("students");
    if (saved) setStudents(JSON.parse(saved));
  }, []);

  // Save data to localStorage whenever students change
  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  // Handle form input
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Add or update student
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullname || !formData.email || !formData.contact || !formData.grade) {
      alert("Please fill all fields!");
      return;
    }

    if (editIndex !== null) {
      const updated = [...students];
      updated[editIndex] = formData;
      setStudents(updated);
      setEditIndex(null);
    } else {
      setStudents([...students, formData]);
    }

    setFormData({ fullname: "", dob: "", email: "", contact: "", grade: "" });
  };

  // Edit student
  const handleEdit = (index) => {
    setFormData(students[index]);
    setEditIndex(index);
  };

  // Delete student
  const handleDelete = (index) => {
    if (window.confirm("Are you sure you want to delete this record?")) {
      const updated = students.filter((_, i) => i !== index);
      setStudents(updated);
    }
  };

  return (
    <section id="students" className="my-5">
      <div className="container">
        <h2 className="text-danger mb-4 text-center">🎓 Student Admissions</h2>

        {/* Form */}
        <div className="card shadow-sm mb-4">
          <div className="card-body">
            <h5 className="card-title">{editIndex !== null ? "Edit Student" : "Add Student"}</h5>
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
                <label className="form-label">Date of Birth</label>
                <input
                  name="dob"
                  type="date"
                  className="form-control"
                  value={formData.dob}
                  onChange={handleChange}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label">Email</label>
                <input
                  name="email"
                  type="email"
                  className="form-control"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label">Contact Number</label>
                <input
                  name="contact"
                  className="form-control"
                  value={formData.contact}
                  onChange={handleChange}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label">Grade Level</label>
                <select
                  name="grade"
                  className="form-select"
                  value={formData.grade}
                  onChange={handleChange}
                >
                  <option value="">Select</option>
                  <option>Kindergarten</option>
                  <option>1</option>
                  <option>2</option>
                  <option>3</option>
                  <option>4</option>
                  <option>5</option>
                </select>
              </div>
              <div className="col-12 text-end">
                <button className="btn btn-danger" type="submit">
                  {editIndex !== null ? "Update" : "Add Student"}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Table */}
        <div className="table-responsive">
          <table className="table table-striped align-middle">
            <thead className="table-danger">
              <tr>
                <th>#</th>
                <th>Full Name</th>
                <th>DOB</th>
                <th>Email</th>
                <th>Contact</th>
                <th>Grade</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center text-muted">
                    No student records yet.
                  </td>
                </tr>
              ) : (
                students.map((s, i) => (
                  <tr key={i}>
                    <td>{i + 1}</td>
                    <td>{s.fullname}</td>
                    <td>{s.dob}</td>
                    <td>{s.email}</td>
                    <td>{s.contact}</td>
                    <td>{s.grade}</td>
                    <td>
                      <button
                        className="btn btn-sm btn-outline-primary me-2"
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
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default Students;
