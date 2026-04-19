import React, { useState, useEffect } from "react";
import axios from "axios";

function AddStudent({ editStudent, setEditStudent, triggerRefresh }) {

  const [student, setStudent] = useState({
    name: "",
    email: "",
    course: ""
  });

  useEffect(() => {
    if (editStudent) setStudent(editStudent);
  }, [editStudent]);

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (student.id) {
      axios.put(`http://localhost:8080/students/${student.id}`, student)
        .then(() => {
          triggerRefresh();
          setEditStudent(null);
        });
    } else {
      axios.post("http://localhost:8080/students", student)
        .then(() => triggerRefresh());
    }

    setStudent({ name: "", email: "", course: "" });
  };

  return (
    <div>
      <h2>{student.id ? "Update Student" : "Add Student"}</h2>

      <form onSubmit={handleSubmit}>
        <input name="name" value={student.name} onChange={handleChange} placeholder="Name" />
        <input name="email" value={student.email} onChange={handleChange} placeholder="Email" />
        <input name="course" value={student.course} onChange={handleChange} placeholder="Course" />
        <button type="submit">
          {student.id ? "Update" : "Add"}
        </button>
      </form>
    </div>
  );
}

export default AddStudent;