import React, { useState } from "react";
import StudentList from "./components/StudentList";
import AddStudent from "./components/AddStudent";
import "./App.css";

function App() {

  const [refresh, setRefresh] = useState(false);
  const [editStudent, setEditStudent] = useState(null);

  const triggerRefresh = () => {
    setRefresh(!refresh);
  };

  return (
    <div className="container">

      <h1>🎓 Student Management System</h1>

      <div className="card">
        <AddStudent
          editStudent={editStudent}
          setEditStudent={setEditStudent}
          triggerRefresh={triggerRefresh}
        />
      </div>

      <div className="card">
        <StudentList
          refresh={refresh}
          setEditStudent={setEditStudent}
        />
      </div>

    </div>
  );
}

export default App;